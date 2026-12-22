(function () {
  'use strict';
  const tabs = [document.getElementById('tab-graph'), document.getElementById('tab-list')];
  const panels = [document.getElementById('graph-panel'), document.getElementById('accessible-content')];
  function show(which, focusHeading = false) {
    const index = which === 'list' ? 1 : 0;
    const wasHidden = panels[index].hidden;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      tab.classList.toggle('active', i === index);
      panels[i].hidden = i !== index;
    });
    if (index === 0 && wasHidden) {
      requestAnimationFrame(() => document.dispatchEvent(new CustomEvent('graph-panel-shown')));
    }
    if (focusHeading) document.getElementById('list-heading').focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(i ? 'list' : 'graph'));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? 1 : 1-i;
      show(next ? 'list' : 'graph');
      tabs[next].focus();
    });
  });
  document.querySelector('.skip-link').addEventListener('click', event => {
    event.preventDefault();
    show('list', true);
  });
  const select = document.getElementById('brand-theme');
  function setTheme(theme) {
    const value = theme === 'industrial' ? 'industrial' : 'editorial';
    document.documentElement.dataset.brand = value;
    select.value = value;
    document.getElementById('brand-logo').src = 'assets/brand/' + value + '.png';
    document.dispatchEvent(new CustomEvent('brand-theme-change'));
  }
  select.addEventListener('change', () => setTheme(select.value));
  // Local edition choice only; default is always editorial on new visits.
  function linkToList() { if (location.hash === '#accessible-content') show('list'); }
  window.addEventListener('hashchange', linkToList);
  linkToList();
})();
