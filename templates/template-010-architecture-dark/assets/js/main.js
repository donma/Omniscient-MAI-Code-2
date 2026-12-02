(() => {
  'use strict';

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');

  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    menuButton.setAttribute('aria-label', open ? '開啟導覽選單' : '關閉導覽選單');
    nav.classList.toggle('is-open', !open);
  });

  nav?.addEventListener('click', (event) => {
    if (!event.target.closest('a')) return;
    nav.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', '開啟導覽選單');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav?.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', '開啟導覽選單');
      menuButton.focus();
    }
  });

  document.querySelectorAll('[data-expand]').forEach((button) => {
    button.addEventListener('click', () => {
      const panel = document.getElementById(button.dataset.expand);
      if (!panel) return;
      const open = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
    });
  });

  const form = document.querySelector('.filter-bar');
  const filters = {
    type: document.querySelector('#type-filter'),
    phase: document.querySelector('#phase-filter'),
    material: document.querySelector('#material-filter')
  };
  const rows = [...document.querySelectorAll('.case-row')];
  const status = document.querySelector('#result-status');
  const emptyState = document.querySelector('#empty-state');

  const filterCases = () => {
    const selected = Object.fromEntries(Object.entries(filters).map(([key, element]) => [key, element.value]));
    let count = 0;

    rows.forEach((row) => {
      const visible = Object.entries(selected).every(([key, value]) => value === 'all' || row.dataset[key] === value);
      row.hidden = !visible;
      if (visible) count += 1;
    });

    const active = Object.values(selected).filter((value) => value !== 'all').length;
    status.textContent = `顯示 ${count} / ${rows.length} 件示意案例${active ? `・已套用 ${active} 項條件` : ''}`;
    emptyState.hidden = count !== 0;
  };

  Object.values(filters).forEach((filter) => filter?.addEventListener('change', filterCases));
  form?.addEventListener('reset', () => requestAnimationFrame(filterCases));

  const currentYear = document.querySelector('[data-year]');
  if (currentYear) currentYear.textContent = String(new Date().getFullYear());
})();
