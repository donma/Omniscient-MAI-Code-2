(() => {
  'use strict';

  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('#mobile-menu');
  const menuLinks = menu ? [...menu.querySelectorAll('a')] : [];

  const setMenu = (open) => {
    if (!menu || !menuButton) return;
    menu.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
    document.body.classList.toggle('menu-open', open);
    if (open) menuLinks[0].focus();
  };

  menuButton?.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  menuLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));

  document.addEventListener('keydown', (event) => {
    if (menu.hidden) return;
    if (event.key === 'Escape') {
      setMenu(false);
      menuButton.focus();
    }
    if (event.key === 'Tab') {
      const focusable = [menuButton, ...menuLinks];
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  const dialog = document.querySelector('#lightbox');
  const dialogImage = dialog?.querySelector('img');
  const dialogCaption = dialog?.querySelector('figcaption');
  let trigger = null;

  document.querySelectorAll('[data-lightbox]').forEach((button) => {
    button.addEventListener('click', () => {
      trigger = button;
      const image = button.querySelector('img');
      if (!dialog || !dialogImage || !dialogCaption || !image) return;
      dialogImage.src = image.currentSrc || image.src;
      dialogImage.hidden = false;
      dialogImage.alt = image.alt;
      dialogCaption.textContent = button.dataset.caption || '';
      dialog.showModal();
    });
  });

  dialog?.querySelector('.lightbox-close')?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog?.addEventListener('close', () => trigger?.focus());

  const filters = [...document.querySelectorAll('.filter-button')];
  const archive = document.querySelector('#archive-grid');
  const result = document.querySelector('#archive-result');
  const emptyState = document.querySelector('#archive-empty');

  if (filters.length && archive) {
    const looks = [...archive.querySelectorAll('.archive-look')];

    filters.forEach((button) => {
      button.addEventListener('click', () => {
        const category = button.dataset.filter;
        let visibleCount = 0;

        filters.forEach((item) => {
          const active = item === button;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', String(active));
        });

        looks.forEach((look) => {
          const visible = category === 'all' || look.dataset.category === category;
          look.hidden = !visible;
          if (visible) visibleCount += 1;
        });

        archive.classList.toggle('is-filtered', category !== 'all');
        result.textContent = `顯示 ${visibleCount} 組${category === 'all' ? '' : button.firstChild.textContent.trim()}造型檔案`;
        emptyState.hidden = visibleCount !== 0;
      });
    });
  }

  document.querySelectorAll('[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      let notice = form.querySelector('.form-success');
      if (!notice) { notice = document.createElement('p'); notice.className = 'form-success'; notice.setAttribute('role','status'); form.append(notice); }
      notice.textContent = '已完成示意預約。本靜態網站不會送出、儲存或建立訂單。';
      form.reset();
    });
  });

  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.look, .collection-intro > div, .material-copy').forEach((element) => {
      element.classList.add('reveal');
      observer.observe(element);
    });
  }
})();
