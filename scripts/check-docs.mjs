import { readdir, readFile, stat } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const requiredDocuments = [
  '.github/docs/requirements.md',
  '.github/docs/architecture.md',
  '.github/docs/design-review.md',
  '.github/docs/impl-plan.md',
  'CHANGELOG.md',
  '.github/docs/PR_DESCRIPTION.md',
];
const errors = [];

for (const document of requiredDocuments) {
  try {
    await stat(join(root, document));
  } catch {
    errors.push(`Missing required lifecycle document: ${document}`);
  }
}

async function findFiles(directory, extension) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const filePath = join(directory, entry.name);
    if (entry.isDirectory()) return findFiles(filePath, extension);
    return entry.isFile() && filePath.endsWith(extension) ? [filePath] : [];
  }));
  return nested.flat();
}

const markdownFiles = [join(root, 'README.md'), ...requiredDocuments.map((file) => join(root, file))];
for (const filePath of markdownFiles) {
  let content;
  try {
    content = await readFile(filePath, 'utf8');
  } catch {
    continue;
  }

  const linkPattern = /\[[^\]]+\]\(([^)]+)\)/g;
  for (const [, destination] of content.matchAll(linkPattern)) {
    if (/^(?:[a-z][a-z\d+.-]*:|#)/i.test(destination)) continue;
    const relativePath = decodeURIComponent(destination.split('#')[0].split('?')[0]);
    if (!relativePath) continue;
    const target = resolve(dirname(filePath), relativePath);
    try {
      await stat(target);
    } catch {
      errors.push(`Broken local link in ${filePath.slice(root.length + 1)}: ${destination}`);
    }
  }
}

let requirements = '';
try {
  requirements = await readFile(join(root, '.github/docs/requirements.md'), 'utf8');
} catch {
  // The missing-document error above is more useful than a second read error.
}

const criteria = [...new Set([...requirements.matchAll(/^### (AC-\d{2})\b/gm)].map((match) => match[1]))];
const testFiles = await findFiles(join(root, 'test'), '.mjs').catch(() => []);
const testContent = (await Promise.all(testFiles.map((filePath) => readFile(filePath, 'utf8')))).join('\n');

for (const criterion of criteria) {
  if (!testContent.includes(criterion)) errors.push(`Acceptance criterion ${criterion} is not referenced by a test.`);
}

if (criteria.length === 0) errors.push('No acceptance criteria found in requirements.md.');

if (errors.length > 0) {
  console.error('Documentation check failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Documentation check passed: ${requiredDocuments.length} lifecycle documents, ${criteria.length} acceptance criteria traced to tests, and local links resolved.`);
}