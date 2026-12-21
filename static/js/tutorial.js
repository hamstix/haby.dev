// The generated excerpts remain visible without JavaScript.
const tutorialNavigation = document.querySelector('.tutorial-navigation details');
const tutorialOutline = document.querySelector('.tutorial-outline');
const desktopTutorial = window.matchMedia('(min-width: 1051px)');

function collapseTutorialMenus() {
  if (desktopTutorial.matches) {
    if (tutorialNavigation) tutorialNavigation.open = false;
    if (tutorialOutline) tutorialOutline.open = false;
  }
}
collapseTutorialMenus();
desktopTutorial.addEventListener('change', collapseTutorialMenus);

for (const explorer of document.querySelectorAll('[data-manifest-explorer]')) {
  const panelButtons = explorer.querySelectorAll('[data-component]');
  const panels = explorer.querySelectorAll('[data-component-panel]');
  const switcher = explorer.querySelector('.manifest-switch');
  const highlight = explorer.querySelector('.manifest-highlight');

  function select(component) {
    for (const button of panelButtons) button.setAttribute('aria-pressed', String(button.dataset.component === component));
    for (const panel of panels) panel.hidden = panel.dataset.componentPanel !== component;
  }

  for (const button of panelButtons) {
    button.addEventListener('click', () => select(button.dataset.component));
  }
  select('api');
  switcher.hidden = false;
  highlight.hidden = false;
  highlight.addEventListener('click', () => {
    const active = explorer.classList.toggle('highlight-resource');
    highlight.setAttribute('aria-pressed', String(active));
  });
}

for (const figure of document.querySelectorAll('[data-manifest-code]')) {
  const button = figure.querySelector('.manifest-copy');
  const status = figure.querySelector('.manifest-status');
  const code = figure.querySelector('pre code');
  if (!navigator.clipboard) continue;
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      status.textContent = 'Copied.';
    } catch {
      status.textContent = 'Copy unavailable. Select the text to copy manually.';
    }
  });
}

for (const link of document.querySelectorAll('a[href="#full-manifest"]')) {
  link.addEventListener('click', () => {
    document.getElementById('full-manifest').open = true;
  });
}