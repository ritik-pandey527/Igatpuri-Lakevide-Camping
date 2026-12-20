const MENU = document.querySelector('.menu-toggle');
const LINKS = document.querySelector('.nav-links');
if (MENU && LINKS) MENU.addEventListener('click', () => {
  const open = LINKS.classList.toggle('open');
  MENU.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
document.querySelectorAll('[data-wa-form]').forEach(form => form.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get('name') || '';
  const phone = data.get('phone') || '';
  const date = data.get('date') || '';
  const people = data.get('people') || '';
  const interest = data.get('interest') || 'Camping enquiry';
  const msg = `Hello Igatpuri Lakeview Camping,%0A%0AI would like to enquire about: ${encodeURIComponent(interest)}%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ADate: ${encodeURIComponent(date)}%0APeople: ${encodeURIComponent(people)}%0APlease share availability and final pricing.`;
  window.open(`https://wa.me/917977393218?text=${msg}`, '_blank', 'noopener');
}));
