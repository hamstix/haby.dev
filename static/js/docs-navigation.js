const desktop = window.matchMedia('(min-width: 1051px)');
const drawerSupported = typeof HTMLDialogElement !== 'undefined' && typeof HTMLDialogElement.prototype.showModal === 'function';
const navigation = document.querySelector('[data-docs-panel="navigation"]');
const navigationTree = navigation.querySelector('nav');
const currentArticle = navigationTree.querySelector('[aria-current="page"]');
const outline = document.querySelector('[data-docs-panel="outline"]');

// Move the existing server-rendered tree into a native modal on small screens.
const trigger = document.querySelector('.open-tree');
trigger.setAttribute('aria-haspopup', 'dialog');
trigger.setAttribute('aria-controls', 'docs-drawer');
trigger.setAttribute('aria-expanded', 'false');

const drawer = document.createElement('dialog');
drawer.id = 'docs-drawer';
drawer.className = 'docs-drawer';
drawer.setAttribute('aria-labelledby', 'docs-drawer-title');
const header = document.createElement('div');
header.className = 'docs-drawer-header';
const title = document.createElement('h2');
title.id = 'docs-drawer-title';
title.textContent = navigation.dataset.title;
const close = document.createElement('button');
close.type = 'button';
close.className = 'docs-drawer-close';
close.textContent = navigation.dataset.close;
close.autofocus = true;
header.append(title, close);
drawer.append(header);
document.body.append(drawer);

function revealCurrent(scroller, center = false) {
  if (!currentArticle) return;
  const item = currentArticle.getBoundingClientRect();
  const bounds = scroller.getBoundingClientRect();
  if (center || item.bottom > bounds.bottom || item.top < bounds.top) {
    scroller.scrollTop += item.top - bounds.top - (bounds.height - item.height) / 2;
  }
}

function openDrawer() {
  drawer.append(navigationTree);
  drawer.showModal();
  trigger.setAttribute('aria-expanded', 'true');
  revealCurrent(navigationTree, true);
}

function closeDrawer() {
  if (!drawer.open) return;
  drawer.close();
  navigation.append(navigationTree);
  trigger.setAttribute('aria-expanded', 'false');
  if (!trigger.hidden) trigger.focus({ preventScroll: true });
}

function setPanels() {
  closeDrawer();
  trigger.hidden = desktop.matches || !drawerSupported;
  navigation.hidden = !desktop.matches && drawerSupported;
  navigation.open = desktop.matches;
  if (desktop.matches) revealCurrent(navigation.parentElement);
  if (outline) outline.open = desktop.matches;
}

trigger.addEventListener('click', openDrawer);
close.addEventListener('click', closeDrawer);
drawer.addEventListener('cancel', event => {
  event.preventDefault();
  closeDrawer();
});
drawer.addEventListener('click', event => {
  if (event.target === drawer) {
    const bounds = drawer.getBoundingClientRect();
    if (event.clientX > bounds.right || event.clientY > bounds.bottom) closeDrawer();
  }
});
navigationTree.addEventListener('click', event => {
  if (event.target.closest('a') && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && event.button === 0) {
    closeDrawer();
  }
});

if (outline) {
  const summary = outline.querySelector('summary');
  outline.addEventListener('keydown', event => {
    if (event.key === 'Escape' && outline.open && !desktop.matches) {
      event.preventDefault();
      outline.open = false;
      summary.focus();
    }
  });
  outline.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || desktop.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    outline.open = false;
    const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  });
}
setPanels();
desktop.addEventListener('change', setPanels);
