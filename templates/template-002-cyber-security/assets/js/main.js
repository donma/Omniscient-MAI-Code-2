(() => {
  'use strict';

  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('#mobile-menu');
  const year = document.querySelector('#year');

  if (year) year.textContent = String(new Date().getFullYear());

  if (toggle && menu) {
    const setMenu = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
      menu.hidden = !open;
      document.body.classList.toggle('menu-open', open);
    };

    toggle.addEventListener('click', () => {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
      }
    });
  }

  const faqItems = [...document.querySelectorAll('[data-faq-item]')];
  const searchForm = document.querySelector('#faq-search-form');
  const searchInput = document.querySelector('#faq-search');
  const resultStatus = document.querySelector('#faq-result-status');
  const emptyState = document.querySelector('#faq-empty');
  const clearButton = document.querySelector('#faq-clear');

  if (faqItems.length && searchForm && searchInput) {
    const setExpanded = (button, expanded) => {
      button.setAttribute('aria-expanded', String(expanded));
      const answer = document.getElementById(button.getAttribute('aria-controls'));
      if (answer) answer.hidden = !expanded;
    };

    faqItems.forEach((item) => {
      const button = item.querySelector('button[aria-controls]');
      if (!button) return;
      button.addEventListener('click', () => {
        setExpanded(button, button.getAttribute('aria-expanded') !== 'true');
      });
      button.addEventListener('keydown', (event) => {
        if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
        const buttons = faqItems.map((entry) => entry.querySelector('button[aria-controls]')).filter((entry) => entry && !entry.closest('[data-faq-item]').hidden);
        const index = buttons.indexOf(button);
        let next = index;
        if (event.key === 'ArrowDown') next = (index + 1) % buttons.length;
        if (event.key === 'ArrowUp') next = (index - 1 + buttons.length) % buttons.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = buttons.length - 1;
        if (buttons[next]) {
          event.preventDefault();
          buttons[next].focus();
        }
      });
    });

    const filterFaq = () => {
      const query = searchInput.value.trim().toLocaleLowerCase('zh-Hant');
      let count = 0;
      faqItems.forEach((item) => {
        const group = item.closest('[data-faq-group]');
        const haystack = `${group?.querySelector('h2')?.textContent || ''} ${item.textContent}`.toLocaleLowerCase('zh-Hant');
        const match = !query || haystack.includes(query);
        item.hidden = !match;
        if (match) count += 1;
      });
      document.querySelectorAll('[data-faq-group]').forEach((group) => {
        group.hidden = ![...group.querySelectorAll('[data-faq-item]')].some((item) => !item.hidden);
      });
      if (resultStatus) resultStatus.textContent = query ? `顯示 ${count} 個符合「${searchInput.value.trim()}」的問題` : '';
      if (emptyState) emptyState.hidden = count !== 0;
      const groups = document.querySelector('.faq-groups');
      if (groups) groups.hidden = count === 0;
    };

    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      filterFaq();
    });
    searchInput.addEventListener('input', filterFaq);
    searchForm.addEventListener('reset', () => window.setTimeout(filterFaq, 0));
    clearButton?.addEventListener('click', () => {
      searchInput.value = '';
      filterFaq();
      searchInput.focus();
    });
  }

  const contactDemo = document.querySelector('[data-demo-contact]');
  if (contactDemo) {
    contactDemo.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!contactDemo.reportValidity()) return;
      const message = contactDemo.querySelector('.form-success');
      if (message) {
        message.hidden = false;
        message.focus?.();
      }
    });
  }

  const bookingForm = document.querySelector('#security-booking-form');
  if (bookingForm) {
    const problem = bookingForm.querySelector('#problem');
    const problemCount = bookingForm.querySelector('#problem-count');
    const formError = bookingForm.querySelector('#form-error');
    const result = document.querySelector('#routing-result');
    const routing = {
      baseline: { label: '資安健檢', title: '先建立環境與控制基準', copy: '下一步可由資產範圍、責任角色與已知疑慮開始，規劃可驗收的健檢工作與非機密交付清單。' },
      monitoring: { label: 'SOC／MDR 評估', title: '先確認監控資產與通報責任', copy: '後續討論可先聚焦監控範圍、事件分級方式、值班窗口與升級路徑，不必在此提供即時告警或日誌。' },
      cloud: { label: '雲端與合規', title: '先確認框架、範圍與權限治理', copy: '後續可對照服務類型、稽核目標與身分管理需求，先界定控制證據，而不是蒐集系統設定值。' },
      response: { label: '事件應變準備', title: '先檢視流程、角色與通報節點', copy: '可從演練情境、決策權限、外部協作與復原驗證開始。若有進行中事件，請立即走組織既有通報流程。' }
    };

    problem.addEventListener('input', () => {
      problemCount.textContent = `${problem.value.length} / 500`;
    });

    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      bookingForm.classList.add('was-validated');
      if (!bookingForm.checkValidity()) {
        formError.hidden = false;
        bookingForm.querySelector(':invalid')?.focus();
        return;
      }

      const data = new FormData(bookingForm);
      const route = routing[data.get('need')];
      document.querySelector('#result-need').textContent = route.label;
      document.querySelector('#result-size').textContent = bookingForm.querySelector('#size').selectedOptions[0].textContent;
      document.querySelector('#result-timeline').textContent = data.get('timeline');
      document.querySelector('#result-next-title').textContent = route.title;
      document.querySelector('#result-next-copy').textContent = route.copy;
      formError.hidden = true;
      result.hidden = false;
      result.focus({ preventScroll: true });
      result.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    bookingForm.addEventListener('reset', () => {
      result.hidden = true;
      formError.hidden = true;
      bookingForm.classList.remove('was-validated');
      problemCount.textContent = '0 / 500';
    });

    document.querySelector('#edit-request').addEventListener('click', () => {
      result.hidden = true;
      bookingForm.querySelector('input, select, textarea')?.focus();
      bookingForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  document.querySelectorAll('[data-demo-form]').forEach((form) => form.addEventListener('submit', (event) => { event.preventDefault(); if (!form.reportValidity()) return; let note=form.querySelector('.form-success'); if(!note){note=document.createElement('p');note.className='form-success';note.setAttribute('role','status');form.append(note)} note.textContent='已完成示意送出。本網站不會傳送或儲存資料。'; form.reset(); }));
})();
