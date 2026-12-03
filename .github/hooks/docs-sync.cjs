const fs = require('node:fs');

function collectStrings(value, output = []) {
  if (typeof value === 'string') output.push(value);
  else if (Array.isArray(value)) value.forEach((entry) => collectStrings(entry, output));
  else if (value && typeof value === 'object') {
    Object.values(value).forEach((entry) => collectStrings(entry, output));
  }
  return output;
}

try {
  const event = JSON.parse(fs.readFileSync(0, 'utf8'));
  const toolName = typeof event.toolName === 'string' ? event.toolName : '';
  const isMutation = /^(?:edit|write|create|replace|apply[_-]?patch|multi[_-]?edit)/i.test(toolName);
  const argumentsText = collectStrings(event.toolArgs ?? event.toolInput ?? {}).join('\n');
  const touchedSource = /\b(?:src|public|test)[\\/][^\s"'`]*\.(?:mjs|js|html|css)\b/i.test(argumentsText);

  if (isMutation && touchedSource) {
    process.stdout.write(JSON.stringify({
      additionalContext: 'A runtime or test file changed. Reconcile .github/docs/requirements.md, .github/docs/architecture.md, .github/docs/impl-plan.md, CHANGELOG.md, and .github/docs/PR_DESCRIPTION.md where the behavior or scope changed; keep acceptance IDs covered by tests. Run npm test and npm run docs:check before finishing. Do not claim external SMS or publishing occurred unless verified.',
    }));
  } else {
    process.stdout.write('{}');
  }
} catch {
  process.stdout.write('{}');
}