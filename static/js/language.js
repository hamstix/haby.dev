// Keep one set of native links. Without dialog support the details disclosure remains usable.
const languagePicker = document.querySelector('.language-picker');
if (languagePicker && typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
  const trigger = languagePicker.querySelector('summary');
  const menu = languagePicker.querySelector('.language-menu');
  const close = menu.querySelector('.language-close');
  const dialog = document.createElement('dialog');
  dialog.className = 'language-dialog';
  dialog.id = 'site-language';
  dialog.setAttribute('aria-labelledby', 'language-title');
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', dialog.id);
  trigger.setAttribute('aria-expanded', 'false');
  close.hidden = false;
  document.body.append(dialog);

  function positionLanguageMenu() {
    if (!dialog.open) return;
    if (matchMedia('(max-width: 760px)').matches) {
      dialog.style.removeProperty('left');
      dialog.style.removeProperty('top');
      return;
    }
    const bounds = trigger.getBoundingClientRect();
    dialog.style.left = Math.max(10, Math.min(innerWidth - dialog.offsetWidth - 10, bounds.right - dialog.offsetWidth)) + 'px';
    dialog.style.top = Math.min(bounds.bottom + 9, Math.max(10, innerHeight - dialog.offsetHeight - 10)) + 'px';
  }

  trigger.addEventListener('click', event => {
    event.preventDefault();
    if (dialog.open) return;
    // A disclosure opened before this deferred script loaded still closes normally.
    if (languagePicker.open) {
      languagePicker.open = false;
      return;
    }
    document.querySelector('.section-list')?.removeAttribute('open');
    dialog.append(menu);
    dialog.showModal();
    trigger.setAttribute('aria-expanded', 'true');
    positionLanguageMenu();
    (menu.querySelector('[aria-current]') || close).focus();
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    languagePicker.append(menu);
    trigger.setAttribute('aria-expanded', 'false');
    trigger.focus({ preventScroll: true });
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  window.addEventListener('resize', positionLanguageMenu);

  function updateLanguageLinks() {
    let fragment;
    try { fragment = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    for (const link of menu.querySelectorAll('[data-language-link]')) {
      const url = new URL(link.href);
      const anchors = link.dataset.anchors.split(' ');
      url.hash = anchors.includes(fragment) ? location.hash : '';
      link.href = url.href;
    }
  }
  updateLanguageLinks();
  window.addEventListener('hashchange', updateLanguageLinks);
  window.addEventListener('pageshow', updateLanguageLinks);
  menu.addEventListener('click', event => {
    if (event.target.closest('a') && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && event.button === 0) dialog.close();
  });
}
