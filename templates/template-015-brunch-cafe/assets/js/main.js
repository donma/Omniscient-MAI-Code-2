(() => {
  'use strict';

  const menuButton = document.querySelector('.menu-button') || document.querySelector('[data-menu]');
  const navigation = document.querySelector('.site-nav') || document.querySelector('[data-nav]');
  const setMenu = (open) => {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? '關閉刊物目錄' : '開啟刊物目錄');
    navigation.classList.toggle('open', open);
    document.body.classList.toggle('locked', open);
  };

  menuButton?.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  navigation?.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  const tabs = [...document.querySelectorAll('[data-menu-tab]')];
  const panels = [...document.querySelectorAll('[data-menu-panel]')];
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.menuTab;
      tabs.forEach((item) => {
        const selected = item === tab;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-selected', String(selected));
      });
      panels.forEach((panel) => {
        const selected = panel.dataset.menuPanel === key;
        panel.classList.toggle('active', selected);
        panel.hidden = !selected;
      });
    });
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      tabs[(tabs.indexOf(tab) + direction + tabs.length) % tabs.length].focus();
      tabs[(tabs.indexOf(tab) + direction + tabs.length) % tabs.length].click();
    });
  });

  const sections = [...document.querySelectorAll('main section[id]')];
  const navLinks = [...document.querySelectorAll('.site-nav a')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    sections.forEach((section) => observer.observe(section));
  }

  const dialog = document.querySelector('.newsletter');
  document.querySelector('.open-dialog')?.addEventListener('click', () => dialog?.showModal());
  document.querySelector('.close-dialog')?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog?.querySelector('form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    form.querySelector('.form-status').textContent = '感謝閱讀示意。此頁沒有傳送或儲存你的電子郵件。';
    form.reset();
  });

  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
})();
