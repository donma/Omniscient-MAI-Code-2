/* NIGHTFALL 夜幕 — 純前端互動 */
(function () {
  'use strict';

  const header = document.querySelector('[data-site-header]');
  const menuButton = document.querySelector('[data-menu-toggle]');
  const navigation = document.querySelector('[data-site-nav]');

  function setMenu(open) {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
    navigation.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
  }

  menuButton?.addEventListener('click', function () {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  navigation?.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setMenu(false);
  });

  let lastHeaderState = null;
  function syncHeader() {
    if (!header) return;
    const shouldFix = window.scrollY > Math.min(720, window.innerHeight * .84);
    if (shouldFix !== lastHeaderState) {
      header.classList.toggle('is-fixed', shouldFix);
      lastHeaderState = shouldFix;
    }
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  document.querySelectorAll('[data-faq-question]').forEach(function (button) {
    button.addEventListener('click', function () {
      const item = button.closest('.faq-item');
      const opening = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(opening));
      item.classList.toggle('is-open', opening);
    });
  });

  document.querySelectorAll('[data-demo-form]').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const submit = form.querySelector('[type="submit"]');
      const defaultText = submit.dataset.defaultText || submit.innerHTML;
      submit.dataset.defaultText = defaultText;
      submit.disabled = true;
      submit.textContent = '正在確認…';

      window.setTimeout(function () {
        submit.disabled = false;
        submit.textContent = '已送出示意表單 ✓';
        let success = form.querySelector('.form-success');
        if (!success) {
          success = document.createElement('div');
          success.className = 'form-success';
          success.setAttribute('role', 'status');
          form.append(success);
        }
        success.textContent = '已完成示意送出。這是靜態設計展示，不會將資料傳送至任何伺服器；正式上線前請由網站管理者串接預約系統。';
        form.reset();
      }, 650);
    });
  });

  document.querySelectorAll('[data-reserve-choice]').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('[data-reserve-choice]').forEach(function (item) {
        item.classList.toggle('is-selected', item === button);
        item.setAttribute('aria-pressed', String(item === button));
      });
      const input = document.querySelector('[name="time"]');
      if (input) input.value = button.dataset.reserveChoice;
    });
  });

  document.querySelectorAll('[data-gallery-filter]').forEach(function (button) {
    button.addEventListener('click', function () {
      const filter = button.dataset.galleryFilter;
      document.querySelectorAll('[data-gallery-filter]').forEach(function (item) {
        const current = item === button;
        item.classList.toggle('is-active', current);
        item.setAttribute('aria-pressed', String(current));
      });
      document.querySelectorAll('[data-gallery-category]').forEach(function (item) {
        const visible = filter === '全部' || item.dataset.galleryCategory.split(' ').includes(filter);
        item.classList.toggle('is-hidden', !visible);
      });
    });
  });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    reveals.forEach(function (element) { observer.observe(element); });
  } else {
    reveals.forEach(function (element) { element.classList.add('is-visible'); });
  }

  document.querySelectorAll('[data-current-year]').forEach(function (element) {
    element.textContent = String(new Date().getFullYear());
  });
}());
