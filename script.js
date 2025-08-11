
// Mobile nav + dropdown
const btn = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
if (btn && menu) {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    menu.classList.toggle('open');
  });
}
// Services dropdown (desktop)
document.querySelectorAll('.dropdown').forEach(dd => {
  const trigger = dd.querySelector('.dropbtn');
  if (trigger) {
    trigger.addEventListener('click', () => dd.classList.toggle('open'));
    dd.addEventListener('mouseleave', () => dd.classList.remove('open'));
  }
});
