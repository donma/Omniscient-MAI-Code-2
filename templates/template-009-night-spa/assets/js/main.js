(() => {
  'use strict';
  const trigger = document.querySelector('[data-menu]');
  const mobileNav = document.querySelector('[data-mobile]');

  function setMenu(open) {
    if (!trigger || !mobileNav) return;
    trigger.setAttribute('aria-expanded', String(open));
    trigger.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
    mobileNav.hidden = !open;
    mobileNav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  }

  trigger?.addEventListener('click', () => setMenu(trigger.getAttribute('aria-expanded') !== 'true'));
  mobileNav?.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setMenu(false);
  });

  document.querySelectorAll('[data-faq]').forEach(question => question.addEventListener('click', () => {
    const open = question.closest('.faq-item').classList.toggle('open');
    question.setAttribute('aria-expanded', String(open));
  }));

  document.querySelectorAll('[data-demo-form]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    let status = form.querySelector('.success');
    if (!status) {
      status = document.createElement('p');
      status.className = 'success';
      status.setAttribute('role', 'status');
      form.append(status);
    }
    status.textContent = '已完成示意送出；本頁不會傳送或儲存任何資料。';
    form.reset();
  }));

  const dateInput = document.querySelector('input[type="date"]');
  if (dateInput) {
    const now = new Date();
    const localToday = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    dateInput.min = localToday;
  }

  const sections = [...document.querySelectorAll('main section[id]')];
  const dockLinks = [...document.querySelectorAll('.dock a')];
  if ('IntersectionObserver' in window && dockLinks.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        dockLinks.forEach(link => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          if (active) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-42% 0px -48%', threshold: 0 });
    sections.forEach(section => observer.observe(section));
  }
})();