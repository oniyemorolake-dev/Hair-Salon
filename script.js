const services = [...document.querySelectorAll('.service')];
const select = document.getElementById('service');
const picked = document.getElementById('picked');
const priceEl = document.getElementById('bookPrice');
const timeEl = document.getElementById('bookTime');

function formatTime(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} h`;
}

function show(service) {
  services.forEach((button) => button.setAttribute('aria-pressed', String(button === service)));
  if (!service) {
    picked.textContent = 'No service selected yet. Choose one from the menu, or pick it here.';
    priceEl.textContent = '$0';
    timeEl.textContent = '0 min';
    return;
  }
  const from = service.dataset.from === '1' ? 'from ' : '';
  picked.textContent = `${service.dataset.name}. ${service.querySelector('.service-note').textContent}.`;
  priceEl.textContent = `${from}$${service.dataset.price}`;
  timeEl.textContent = formatTime(Number(service.dataset.time));
  select.value = service.dataset.name;
}

services.forEach((button) => {
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => {
    show(button);
    document.getElementById('book').scrollIntoView();
  });
});

select.addEventListener('change', () => {
  show(services.find((button) => button.dataset.name === select.value) || null);
});

const today = new Date();
document.getElementById('day').min = [today.getFullYear(), today.getMonth() + 1, today.getDate()]
  .map((n) => String(n).padStart(2, '0')).join('-');

document.getElementById('bookForm').addEventListener('submit', (event) => {
  event.preventDefault();
  document.getElementById('status').textContent = 'This is a concept site, so nothing was sent. On a real salon site, this request would go to the studio.';
});
