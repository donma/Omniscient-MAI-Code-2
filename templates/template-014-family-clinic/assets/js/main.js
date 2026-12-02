(() => {
  'use strict';

  const menuButton = document.querySelector('[data-menu]');
  const navigation = document.querySelector('[data-nav]');

  function setMenu(open) {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    menuButton.querySelector('.sr-only').textContent = open ? '關閉導覽' : '開啟導覽';
  }

  menuButton?.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  navigation?.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });

  const careContent = {
    adult: {
      title: '成人一般照護',
      intro: '若你需要詢問近期不適、一般健康問題或不確定後續方向，可先聯絡診所確認門診安排。',
      fit: '一般家庭醫學評估與必要檢查協調',
      prepare: '既有用藥清單、近期報告與就醫需求'
    },
    child: {
      title: '兒童與青少年',
      intro: '針對一般成長、健康與就診準備，可先由家長或法定代理人確認診所服務與陪同安排。',
      fit: '一般家庭健康諮詢與依年齡調整的照護評估',
      prepare: '成長與預防接種紀錄、現有照護疑問'
    },
    senior: {
      title: '長者與家庭陪同',
      intro: '若涉及多次就醫、回診安排或日常照護疑問，可先確認診所服務範圍與陪同者需求。',
      fit: '家庭醫學評估、就醫資訊整理與必要協調',
      prepare: '完整用藥清單、既往就診摘要與陪同方式'
    },
    chronic: {
      title: '慢性病回診',
      intro: '回診安排、追蹤資訊與用藥疑問，應依原本醫療計畫與醫師指示確認，不宜自行調整治療。',
      fit: '定期追蹤、檢查協調與回診方向確認',
      prepare: '目前用藥清單、近期檢驗與前次醫囑'
    },
    prevent: {
      title: '預防保健',
      intro: '健檢或疫苗選項需依年齡、健康狀況、政府建議與實際供應確認，不保證當日可提供。',
      fit: '預防保健資訊、健檢需求與疫苗諮詢',
      prepare: '年齡、已有接種或健檢紀錄、重點問題'
    }
  };

  const tabList = document.querySelector('[role="tablist"]');
  const tabs = [...document.querySelectorAll('[data-care]')];
  const panel = document.querySelector('#care-detail');

  function selectCare(tab, focus = false) {
    const key = tab.dataset.care;
    const content = careContent[key];
    if (!content || !panel) return;

    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });

    panel.setAttribute('aria-labelledby', tab.id);
    panel.querySelector('[data-result-title]').textContent = content.title;
    panel.querySelector('[data-result-intro]').textContent = content.intro;
    panel.querySelector('[data-result-fit]').textContent = content.fit;
    panel.querySelector('[data-result-prepare]').textContent = content.prepare;
    if (focus) tab.focus();
  }

  tabs.forEach((tab) => tab.addEventListener('click', () => selectCare(tab)));
  tabList?.addEventListener('keydown', (event) => {
    const current = tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true');
    let next = current;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (current + 1) % tabs.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    selectCare(tabs[next], true);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 780) setMenu(false);
  }, { passive: true });
})();
