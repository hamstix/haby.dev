const security = document.querySelector('.product-security');
if (security) {
  const toggle = security.querySelector('.security-switch');
  const result = security.querySelector('[role="status"]');
  const delivery = security.querySelector('.security-delivery-state');
  toggle.addEventListener('click', () => {
    const allowed = toggle.getAttribute('aria-checked') === 'false';
    toggle.setAttribute('aria-checked', String(allowed));
    security.classList.toggle('is-denied', !allowed);
    delivery.textContent = allowed ? delivery.dataset.delivered : delivery.dataset.withheld;
    result.textContent = allowed ? result.dataset.allowed : result.dataset.denied;
  });
  security.querySelector('[data-security-instruction]').hidden = false;
  toggle.hidden = false;
}
