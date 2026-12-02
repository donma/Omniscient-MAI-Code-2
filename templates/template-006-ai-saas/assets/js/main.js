/* 脈光 Synapse — 原生前端互動 */
(function () {
  'use strict';

  const toggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-site-nav]');
  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '關閉主選單' : '開啟主選單');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
  }
  toggle?.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav?.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setMenu(false);
  });

  document.querySelectorAll('[data-resource-filter]').forEach(function (button) {
    button.addEventListener('click', function () {
      const filter = button.dataset.resourceFilter;
      document.querySelectorAll('[data-resource-filter]').forEach(function (item) {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      document.querySelectorAll('[data-resource-type]').forEach(function (card) {
        card.hidden = filter !== '全部' && card.dataset.resourceType !== filter;
      });
    });
  });

  document.querySelectorAll('[data-usecase-choice]').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('[data-usecase-choice]').forEach(function (item) {
        const active = item === button;
        item.classList.toggle('is-selected', active);
        item.setAttribute('aria-pressed', String(active));
      });
      const input = document.querySelector('[name="usecase"]');
      if (input) input.value = button.dataset.usecaseChoice;
    });
  });

  document.querySelectorAll('[data-faq-question]').forEach(function (button) {
    button.addEventListener('click', function () {
      const item = button.closest('.faq-item');
      const opening = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(opening));
      item.classList.toggle('is-open', opening);
    });
  });

  const faqSearch = document.querySelector('[data-faq-search]');
  faqSearch?.addEventListener('input', function () {
    const needle = this.value.trim().toLocaleLowerCase('zh-Hant');
    let found = 0;
    document.querySelectorAll('.faq-item').forEach(function (item) {
      const text = item.textContent.toLocaleLowerCase('zh-Hant');
      const visible = !needle || text.includes(needle);
      item.hidden = !visible;
      if (visible) found += 1;
    });
    const empty = document.querySelector('[data-faq-empty]');
    if (empty) empty.hidden = found > 0;
  });

  document.querySelectorAll('[data-capability-filter]').forEach(function (button) {
    button.addEventListener('click', function () {
      const filter = button.dataset.capabilityFilter;
      document.querySelectorAll('[data-capability-filter]').forEach(function (item) {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      let count = 0;
      document.querySelectorAll('[data-capability-category]').forEach(function (row) {
        const visible = filter === '全部' || row.dataset.capabilityCategory.split(' ').includes(filter);
        row.hidden = !visible;
        if (visible) count += 1;
      });
      const counter = document.querySelector('[data-capability-count]');
      if (counter) counter.textContent = `${count} capabilities`;
    });
  });

  const generateButton = document.querySelector('[data-generate-demo]');
  generateButton?.addEventListener('click', function () {
    const answer = document.querySelector('[data-answer-state]');
    const label = document.querySelector('[data-answer-label]');
    if (!answer || !label) return;
    generateButton.disabled = true;
    generateButton.textContent = '整理中…';
    label.textContent = '正在核對來源';
    answer.setAttribute('aria-busy', 'true');
    window.setTimeout(function () {
      label.textContent = '已完成示意草稿';
      answer.setAttribute('aria-busy', 'false');
      answer.querySelector('h2').textContent = '已整理四個重點，等待人工確認';
      generateButton.disabled = false;
      generateButton.textContent = '再次示範 ↗';
    }, 700);
  });

  document.querySelectorAll('[data-demo-form]').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const button = form.querySelector('[type="submit"]');
      button.disabled = true;
      button.textContent = '確認中…';
      window.setTimeout(function () {
        let message = form.querySelector('.form-success');
        if (!message) {
          message = document.createElement('p');
          message.className = 'form-success';
          message.setAttribute('role', 'status');
          form.append(message);
        }
        message.textContent = '已完成示意送出。這份靜態設計不會傳送、儲存或收集表單資料。';
        button.disabled = false;
        button.textContent = '已送出示意 ✓';
        form.reset();
      }, 600);
    });
  });

  document.querySelectorAll('[data-current-year]').forEach(function (item) {
    item.textContent = String(new Date().getFullYear());
  });
}());
