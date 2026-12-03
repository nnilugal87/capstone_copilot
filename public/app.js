const lookupForm = document.querySelector('#lookup-form');
const lookupMessage = document.querySelector('#lookup-message');
const orderPanel = document.querySelector('#order-panel');
const emptyPanel = document.querySelector('#empty-panel');
const smsForm = document.querySelector('#sms-form');
const smsMessage = document.querySelector('#sms-message');
let currentGuestDetails = null;
let refreshTimer = null;

function stopOrderRefresh() {
  if (refreshTimer !== null) clearInterval(refreshTimer);
  refreshTimer = null;
}

function startOrderRefresh() {
  stopOrderRefresh();
  if (currentGuestDetails && !document.hidden) {
    refreshTimer = setInterval(() => refreshOrder(), 15_000);
  }
}

function showMessage(element, message, kind = '') {
  element.textContent = message;
  element.dataset.kind = kind;
}

async function postJson(url, payload) {
  let response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error('Unable to reach the tracking service. Please try again.');
  }

  let body;
  try {
    body = await response.json();
  } catch {
    throw new Error('The request could not be completed. Please try again.');
  }

  if (!response.ok) {
    throw new Error(typeof body.error === 'string'
      ? body.error
      : 'The request could not be completed. Please try again.');
  }
  return body;
}

function renderOrder(order) {
  const orderStatus = document.querySelector('#order-status');
  if (orderStatus.textContent !== order.status) orderStatus.textContent = order.status;
  document.querySelector('#order-reference').textContent = order.orderNumber;
  document.querySelector('#order-eta').textContent = order.eta;
  document.querySelector('#order-delivery-date').textContent = order.estimatedDeliveryDate;
  document.querySelector('#last-updated').textContent = new Intl.DateTimeFormat(undefined, {
    hour: 'numeric', minute: '2-digit', second: '2-digit',
  }).format(new Date());
  const mapPanel = document.querySelector('#order-map');
  if (order.map?.available) {
    mapPanel.hidden = false;
    document.querySelector('#order-map-label').textContent = order.map.label;
    document.querySelector('#order-map-area').textContent = order.map.area;
  } else {
    mapPanel.hidden = true;
  }

  const timeline = document.querySelector('#order-timeline');
  timeline.replaceChildren(...order.timeline.map((event) => {
    const item = document.createElement('li');
    const label = document.createElement('span');
    const time = document.createElement('time');

    item.className = `timeline-item${event.complete ? ' is-complete' : ''}`;
    label.textContent = event.label;
    time.textContent = event.time;
    item.append(label, time);
    return item;
  }));

  const items = document.querySelector('#order-items');
  items.replaceChildren(...order.items.map((itemName) => {
    const item = document.createElement('li');
    item.textContent = itemName;
    return item;
  }));

  orderPanel.hidden = false;
  emptyPanel.hidden = true;
}

async function refreshOrder({ announce = false } = {}) {
  if (!currentGuestDetails) return;

  try {
    const order = await postJson('/api/orders/lookup', currentGuestDetails);
    renderOrder(order);
    if (announce) showMessage(lookupMessage, 'Your delivery is on its way.', 'success');
  } catch (error) {
    showMessage(lookupMessage, error.message, 'error');
    if (error.message.startsWith('Order not found')) {
      currentGuestDetails = null;
      orderPanel.hidden = true;
      emptyPanel.hidden = false;
      stopOrderRefresh();
    }
  }
}

lookupForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  stopOrderRefresh();
  currentGuestDetails = {
    orderNumber: lookupForm.elements.orderNumber.value.trim(),
    email: lookupForm.elements.email.value.trim(),
  };
  if (lookupForm.elements.phoneNumber?.value.trim()) {
    currentGuestDetails.phoneNumber = lookupForm.elements.phoneNumber.value.replaceAll(' ', '').replaceAll('-', '');
  }
  showMessage(lookupMessage, 'Checking the market route…');
  await refreshOrder({ announce: true });
  startOrderRefresh();
});

document.querySelector('#sample-button').addEventListener('click', () => {
  lookupForm.elements.orderNumber.value = 'ORD-1042';
  lookupForm.elements.email.value = 'guest@example.test';
  lookupForm.requestSubmit();
});

smsForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!currentGuestDetails) {
    showMessage(smsMessage, 'Find an order before enabling updates.', 'error');
    return;
  }

  const payload = {
    ...currentGuestDetails,
    phoneNumber: smsForm.elements.phoneNumber.value.replaceAll(' ', '').replaceAll('-', ''),
    consent: smsForm.elements.consent.checked,
  };

  try {
    const result = await postJson('/api/orders/sms', payload);
    showMessage(smsMessage, result.message, 'success');
  } catch (error) {
    showMessage(smsMessage, error.message, 'error');
  }
});

const stopButton = document.querySelector('#sms-stop');
stopButton.addEventListener('click', async () => {
  if (!currentGuestDetails) {
    showMessage(smsMessage, 'Find an order before stopping updates.', 'error');
    return;
  }

  try {
    const result = await postJson('/api/orders/sms/stop', currentGuestDetails);
    showMessage(smsMessage, result.message, 'success');
  } catch (error) {
    showMessage(smsMessage, error.message, 'error');
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopOrderRefresh();
  else if (currentGuestDetails) {
    refreshOrder();
    startOrderRefresh();
  }
});

const quickOrderNumber = new URLSearchParams(window.location.search).get('order');
if (quickOrderNumber) {
  lookupForm.elements.orderNumber.value = quickOrderNumber;
}