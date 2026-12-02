/* 全職設計視角 — 純前端展示站 */
(function () {
  'use strict';

  const FALLBACK_TEMPLATES = [
    {
      id: 'template-001', slug: 'luxury-bar', name: '夜幕 Nightfall', englishName: 'Luxury Bar',
      description: '以黑金低光源與沉浸式畫面，打造值得細讀的餐酒館夜晚。',
      industry: '酒吧・餐酒館', industryCategory: '餐飲甜點', colorTheme: '黑金低光源',
      backgroundMode: 'dark', layoutType: '大圖沉浸式 Hero', heroPattern: 'fullscreen-atmosphere-hero',
      navigationPattern: 'transparent-editorial-topbar', contentRhythm: 'visual-story-menu-event-booking',
      previewImage: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=82',
      demoUrl: 'templates/template-001-luxury-bar/index.html', zipUrl: '', hasZip: false, hasDemo: false,
      promptUrl: 'templates/template-001-luxury-bar/prompt.md', pageCount: 12, imageRich: true,
      status: 'candidate', isFeatured: true, tags: ['餐飲甜點', '酒吧', '深色底', '黑金色', '訂位 CTA']
    },
    {
      id: 'template-006', slug: 'ai-saas', name: '流域 LUMA AI', englishName: 'AI SaaS',
      description: '將複雜 AI 流程拆成可理解的 Bento 模組，兼具科技感與產品轉換。',
      industry: 'AI 軟體・SaaS', industryCategory: '科技商務', colorTheme: '午夜紫・霧藍',
      backgroundMode: 'dark', layoutType: 'Bento Grid 現代資訊版', heroPattern: 'interactive-product-canvas',
      navigationPattern: 'floating-command-header', contentRhythm: 'product-bento-workflow-proof-demo',
      previewImage: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1400&q=82',
      demoUrl: 'templates/template-006-ai-saas/index.html', zipUrl: '', hasZip: false, hasDemo: false,
      promptUrl: 'templates/template-006-ai-saas/prompt.md', pageCount: 12, imageRich: true,
      status: 'candidate', isFeatured: true, tags: ['科技商務', 'AI SaaS', '深色底', 'Bento Grid', '預約 Demo']
    },
    {
      id: 'template-013', slug: 'beauty-studio', name: '柔域 RE:SKIN', englishName: 'Beauty Studio',
      description: '以膚質顧問的專業節奏，呈現柔和卻不失說服力的美業品牌。',
      industry: '美容工作室・美甲美睫', industryCategory: '美妝美業', colorTheme: '奶茶・暖霧白',
      backgroundMode: 'light', layoutType: '左右分割 Split Layout', heroPattern: 'diagnostic-portrait-split',
      navigationPattern: 'appointment-centered-topbar', contentRhythm: 'skin-assessment-treatment-proof-booking',
      previewImage: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1400&q=82',
      demoUrl: 'templates/template-013-beauty-studio/index.html', zipUrl: '', hasZip: false, hasDemo: false,
      promptUrl: 'templates/template-013-beauty-studio/prompt.md', pageCount: 12, imageRich: true,
      status: 'candidate', isFeatured: true, tags: ['美妝美業', '美容工作室', '淺色底', 'Split Layout', '預約 CTA']
    }
  ];

  const PALETTES = [
    ['#161510', '#d4b16f'], ['#07182a', '#67d9ff'], ['#111111', '#f2f0e8'], ['#1c1b18', '#ff6236'],
    ['#121214', '#d8d9df'], ['#171326', '#b69cff'], ['#0b1727', '#e3b969'], ['#171a1d', '#e43e30'],
    ['#0c211b', '#a5c69c'], ['#171817', '#c5c7c1'], ['#20122d', '#ff4bd0'], ['#292a2b', '#dbcfb8'],
    ['#cbb7a4', '#815c48'], ['#d7e7ee', '#2876a4'], ['#f5e9cb', '#dd4c2d'], ['#f0e5da', '#b48683'],
    ['#dce8c5', '#52723c'], ['#dceafa', '#e9b62f'], ['#e8ddd0', '#73533c'], ['#dfe9d7', '#f08d50'],
    ['#dde2c5', '#3e633a'], ['#c8a982', '#4e3022'], ['#dce0db', '#68a55b'], ['#f1d65d', '#e75032']
  ];

  const PAGE_INDEX = [
    ['01', '首頁', 'index.html', '品牌識別與首屏主題'],
    ['02', '品牌故事', 'about.html', '理念、緣起與團隊介紹'],
    ['03', '服務項目', 'services.html', '完整服務／商品總覽'],
    ['04', '服務詳情', 'service-detail.html', '單一方案的深度說明'],
    ['05', '作品案例', 'portfolio.html', '案例、成果與實際場景'],
    ['06', '顧客回饋', 'reviews.html', '評價、數據與信任證明'],
    ['07', '常見問題', 'faq.html', '服務前後的關鍵疑問'],
    ['08', '預約服務', 'booking.html', '低壓力表單與預約資訊'],
    ['09', '服務流程', 'process.html', '從接觸到完成的旅程'],
    ['10', '知識文章', 'blog.html', '專業內容與選題索引'],
    ['11', '文章內文', 'blog-detail.html', '可套用的內容閱讀版面'],
    ['12', '聯絡我們', 'contact.html', '地址、交通與聯絡管道']
  ];

  function getTemplateTags(template) {
    if (Array.isArray(template.tags)) {
      return template.tags;
    }

    if (template.tags && typeof template.tags === 'object') {
      return Object.values(template.tags).flat().filter(Boolean);
    }

    return [];
  }

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>'"]/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character];
    });
  }

  function getNumber(template) {
    return Number.parseInt(String(template.id).replace(/\D/g, ''), 10) || 1;
  }

  function getPalette(template) {
    return PALETTES[Math.max(0, Math.min(PALETTES.length - 1, getNumber(template) - 1))];
  }

  function labelForMode(mode) {
    return mode === 'dark' ? '深色底' : '淺色底';
  }

  function statusFor(template) {
    if (template.hasDemo && template.status === 'complete') return '完整網站；可直接預覽';
    if (template.status === 'production') return '代表作施工中；正在逐頁完成 12 頁內容';
    return '版型已規劃；依施工順序逐套實作';
  }

  function hasEmbeddedData() {
    try { return Array.isArray(TEMPLATES_DATA) && TEMPLATES_DATA.length; } catch (_) { return 0; }
  }

  async function loadTemplates() {
    const embedded = hasEmbeddedData() ? TEMPLATES_DATA : FALLBACK_TEMPLATES;
    if (window.location.protocol === 'file:') return embedded;

    try {
      const response = await fetch('data/templates.json', { cache: 'no-store' });
      if (!response.ok) throw new Error('無法讀取 templates.json');
      const json = await response.json();
      return Array.isArray(json) && json.length ? json : embedded;
    } catch (error) {
      console.warn('改用內嵌展示資料：', error);
      return embedded;
    }
  }

  function setupHeader() {
    const toggle = document.querySelector('.menu-toggle');
    const navigation = document.querySelector('.primary-nav');
    if (!toggle || !navigation) return;

    function closeMenu() {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '開啟主選單');
      navigation.classList.remove('is-open');
      document.body.classList.remove('menu-open');
    }

    toggle.addEventListener('click', function () {
      const opening = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(opening));
      toggle.setAttribute('aria-label', opening ? '關閉主選單' : '開啟主選單');
      navigation.classList.toggle('is-open', opening);
      document.body.classList.toggle('menu-open', opening);
    });

    navigation.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeMenu();
    });
  }

  function setupPromptDialog() {
    const dialog = document.querySelector('[data-prompt-dialog]');
    if (!dialog) return { open: function () {} };

    function open(template) {
      const tags = getTemplateTags(template);
      dialog.querySelector('[data-prompt-id]').textContent = template.id;
      dialog.querySelector('[data-prompt-title]').textContent = template.name;
      dialog.querySelector('[data-prompt-description]').textContent = template.description;
      dialog.querySelector('[data-prompt-industry]').textContent = `${template.industryCategory}／${template.industry}`;
      dialog.querySelector('[data-prompt-layout]').textContent = template.layoutType;
      dialog.querySelector('[data-prompt-color]').textContent = `${template.colorTheme}・${labelForMode(template.backgroundMode)}`;
      dialog.querySelector('[data-prompt-status]').textContent = `${statusFor(template)}。主要標籤：${tags.join('、')}。`;
      const fileLink = dialog.querySelector('[data-prompt-file]');
      fileLink.href = template.promptUrl;
      fileLink.hidden = !template.promptUrl;
      const copyButton = dialog.querySelector('[data-copy-prompt]');
      if (copyButton) {
        copyButton.dataset.promptUrl = template.promptUrl || '';
        copyButton.dataset.promptText = `${template.name}\n\n${template.description}\n\n產業：${template.industryCategory}／${template.industry}\n版型：${template.layoutType}\nHero：${template.heroPattern}\n導覽：${template.navigationPattern}\n節奏：${template.contentRhythm}\n色彩：${template.colorTheme}\n\n本樣板不是一般 Hero + 三卡片 + FAQ + CTA 的公版結構。`;
        copyButton.textContent = '複製 Prompt';
      }
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }

    dialog.querySelectorAll('[data-close-prompt]').forEach(function (button) {
      button.addEventListener('click', function () { dialog.close(); });
    });
    dialog.querySelector('[data-copy-prompt]')?.addEventListener('click', async function () {
      const button = this;
      let text = button.dataset.promptText || '';
      if (window.location.protocol !== 'file:' && button.dataset.promptUrl) {
        try {
          const response = await fetch(button.dataset.promptUrl, { cache: 'no-store' });
          if (response.ok) text = await response.text();
        } catch (_) { /* file fallback remains available */ }
      }
      try {
        await navigator.clipboard.writeText(text);
        button.textContent = '已複製 ✓';
      } catch (_) {
        const area = document.createElement('textarea');
        area.value = text;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.append(area);
        area.select();
        document.execCommand('copy');
        area.remove();
        button.textContent = '已複製 ✓';
      }
      window.setTimeout(function () { button.textContent = '複製 Prompt'; }, 1800);
    });
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
    return { open: open };
  }

  function cardMarkup(template) {
    const number = getNumber(template);
    const palette = getPalette(template);
    const tags = getTemplateTags(template);
    const canPreview = Boolean(template.demoUrl) && (template.hasDemo || template.status === 'complete') && Number(template.pageCount) === 12;
    const demoLink = canPreview
      ? `<a class="card-action primary" href="${escapeHTML(template.demoUrl)}">預覽網站 <span>↗</span></a>`
      : '<button class="card-action primary" type="button" disabled>網站施工中 <span>—</span></button>';
    const badge = template.status === 'complete' ? '已完成' : template.status === 'production' ? '逐頁施工中' : '版型規劃完成';
    const visualTitle = escapeHTML(template.name.split('/')[0].trim());

    return `<article class="template-card" data-id="${escapeHTML(template.id)}" data-mode="${escapeHTML(template.backgroundMode)}" data-variant="${(number % 6) + 1}" style="--preview-bg:${palette[0]};--accent:${palette[1]}">
      <a class="card-visual" href="${canPreview ? escapeHTML(template.demoUrl) : `template-detail.html?id=${encodeURIComponent(template.id)}`}" aria-label="${canPreview ? '預覽' : '查看'} ${escapeHTML(template.name)} 網站">
        <img src="${escapeHTML(template.previewImage)}" alt="${escapeHTML(template.industry)}風格的 ${escapeHTML(template.name)} 網站預覽" width="1000" height="660" loading="lazy">
        <span class="visual-scrim"></span>
        ${template.status === 'production' ? '<span class="preview-state">Now building / 逐頁施工</span>' : ''}
        <span class="visual-topline"><i></i><span>${escapeHTML(template.englishName)}</span><i></i></span>
        <span class="visual-title"><small>${escapeHTML(template.layoutType)}</small><strong>${visualTitle}</strong></span>
        <span class="visual-footer"><span>${escapeHTML(template.industryCategory)} / ${String(number).padStart(3, '0')}</span><i></i><span>12 pages</span></span>
      </a>
      <div class="card-topline"><span class="card-id">T${String(number).padStart(3, '0')} / ${escapeHTML(template.englishName)}</span><span class="card-mode"><i></i>${labelForMode(template.backgroundMode)}</span></div>
      <div class="card-heading"><h3>${escapeHTML(template.name)}</h3><p class="english-name">${escapeHTML(template.industry)}・${escapeHTML(template.colorTheme)}</p></div>
      <p class="card-description">${escapeHTML(template.description)}</p>
      <dl class="card-specs"><div><dt>Industry</dt><dd>${escapeHTML(template.industryCategory)}</dd></div><div><dt>Layout</dt><dd title="${escapeHTML(template.layoutType)}">${escapeHTML(template.layoutType)}</dd></div></dl>
      <div class="card-tags">${tags.slice(0, 4).map(tag => `<span>#${escapeHTML(tag)}</span>`).join('')}</div>
      <div class="card-badges"><span class="ready">12 Pages</span><span>Prompt</span><span>圖片豐富</span><span>${badge}</span></div>
      <div class="card-actions">${demoLink}<a class="card-action" href="template-detail.html?id=${encodeURIComponent(template.id)}">查看詳情 <span>→</span></a><div class="card-secondary-actions"><button class="card-action" type="button" data-open-prompt="${escapeHTML(template.id)}">查看／複製 Prompt <span>↗</span></button><button class="card-action" type="button" disabled>ZIP 待打包 <span>—</span></button></div></div>
    </article>`;
  }

  function setupGallery(templates, promptDialog) {
    const grid = document.querySelector('[data-template-grid]');
    if (!grid) return;

    const state = { industry: '全部', mode: '全部', layout: '全部', feature: '', search: '', view: 'grid' };
    const count = document.querySelector('[data-result-count]');
    const empty = document.querySelector('[data-empty-state]');
    const active = document.querySelector('[data-active-filters]');
    const filterPanel = document.querySelector('#filter-panel');
    const mobileFilterButton = document.querySelector('.mobile-filter-button');

    function matchesFeature(template, feature) {
      if (!feature) return true;
      const tags = getTemplateTags(template).join(' ');
      if (feature === '圖片豐富') return Boolean(template.imageRich);
      if (feature === '預約 CTA') return /預約|訂位|諮詢/.test(tags);
      if (feature === '活動') return template.industryCategory === '活動組織' || /活動|演出/.test(tags);
      if (feature === '商品') return template.industryCategory === '零售商品' || /商品|選品/.test(tags);
      return tags.includes(feature);
    }

    function getFiltered() {
      const needle = state.search.trim().toLocaleLowerCase('zh-Hant');
      return templates.filter(function (template) {
        const tags = getTemplateTags(template);
        const haystack = [template.id, template.name, template.englishName, template.industry, template.industryCategory, template.colorTheme, template.layoutType, ...tags].join(' ').toLocaleLowerCase('zh-Hant');
        return (state.industry === '全部' || template.industryCategory === state.industry)
          && (state.mode === '全部' || template.backgroundMode === state.mode)
          && (state.layout === '全部' || template.layoutType === state.layout)
          && (!needle || haystack.includes(needle))
          && matchesFeature(template, state.feature);
      });
    }

    function activeFiltersMarkup() {
      const items = [
        ['industry', state.industry === '全部' ? '' : state.industry],
        ['mode', state.mode === '全部' ? '' : labelForMode(state.mode)],
        ['layout', state.layout === '全部' ? '' : state.layout],
        ['feature', state.feature],
        ['search', state.search ? `搜尋：${state.search}` : '']
      ].filter(function (item) { return item[1]; });
      return items.map(function (item) {
        return `<button type="button" data-remove-filter="${item[0]}">${escapeHTML(item[1])}<span aria-hidden="true">×</span></button>`;
      }).join('');
    }

    function render() {
      const results = getFiltered();
      grid.innerHTML = results.map(cardMarkup).join('');
      grid.classList.toggle('list-view', state.view === 'list');
      count.textContent = String(results.length);
      empty.hidden = results.length !== 0;
      active.innerHTML = activeFiltersMarkup();
      const filterTotal = [state.industry !== '全部', state.mode !== '全部', state.layout !== '全部', Boolean(state.feature), Boolean(state.search)].filter(Boolean).length;
      document.querySelectorAll('[data-filter-count]').forEach(function (element) { element.textContent = filterTotal ? String(filterTotal) : ''; });

      document.querySelectorAll('[data-quick-filter]').forEach(function (button) {
        const value = button.dataset.quickFilter;
        const selected = (state.mode === 'dark' && value === '深色底') || (state.mode === 'light' && value === '淺色底') || state.industry === value;
        button.classList.toggle('is-active', selected);
      });
    }

    function closeFilters() {
      filterPanel.classList.remove('is-open');
      mobileFilterButton.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('filters-open');
    }

    document.querySelectorAll('[name="industry"]').forEach(function (input) {
      input.addEventListener('change', function () { state.industry = this.value; render(); });
    });
    document.querySelectorAll('[name="mode"]').forEach(function (input) {
      input.addEventListener('change', function () { state.mode = this.value; render(); });
    });
    document.querySelector('#layout-filter')?.addEventListener('change', function () { state.layout = this.value; render(); });
    document.querySelector('#template-search')?.addEventListener('input', function () { state.search = this.value; render(); });

    document.querySelectorAll('[data-view]').forEach(function (button) {
      button.addEventListener('click', function () {
        state.view = this.dataset.view;
        document.querySelectorAll('[data-view]').forEach(function (item) {
          const current = item === button;
          item.classList.toggle('is-active', current);
          item.setAttribute('aria-pressed', String(current));
        });
        render();
      });
    });

    document.querySelectorAll('[data-feature]').forEach(function (button) {
      button.addEventListener('click', function () {
        state.feature = state.feature === this.dataset.feature ? '' : this.dataset.feature;
        document.querySelectorAll('[data-feature]').forEach(function (item) {
          item.classList.toggle('is-active', item.dataset.feature === state.feature);
        });
        render();
      });
    });

    document.querySelectorAll('[data-quick-filter]').forEach(function (button) {
      button.addEventListener('click', function () {
        const value = this.dataset.quickFilter;
        if (value === '深色底' || value === '淺色底') {
          state.mode = state.mode === (value === '深色底' ? 'dark' : 'light') ? '全部' : value === '深色底' ? 'dark' : 'light';
          document.querySelector(`input[name="mode"][value="${state.mode}"]`).checked = true;
        } else {
          state.industry = state.industry === value ? '全部' : value;
          document.querySelector(`input[name="industry"][value="${state.industry}"]`).checked = true;
        }
        render();
        document.querySelector('#gallery').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    document.querySelectorAll('[data-clear-filters]').forEach(function (button) {
      button.addEventListener('click', function () {
        Object.assign(state, { industry: '全部', mode: '全部', layout: '全部', feature: '', search: '' });
        document.querySelector('#template-search').value = '';
        document.querySelector('input[name="industry"][value="全部"]').checked = true;
        document.querySelector('input[name="mode"][value="全部"]').checked = true;
        document.querySelector('#layout-filter').value = '全部';
        document.querySelectorAll('[data-feature]').forEach(function (item) { item.classList.remove('is-active'); });
        render();
      });
    });

    active.addEventListener('click', function (event) {
      const target = event.target.closest('[data-remove-filter]');
      if (!target) return;
      const type = target.dataset.removeFilter;
      state[type] = type === 'search' || type === 'feature' ? '' : '全部';
      if (type === 'search') document.querySelector('#template-search').value = '';
      if (type === 'industry' || type === 'mode') document.querySelector(`input[name="${type}"][value="全部"]`).checked = true;
      if (type === 'layout') document.querySelector('#layout-filter').value = '全部';
      if (type === 'feature') document.querySelectorAll('[data-feature]').forEach(function (item) { item.classList.remove('is-active'); });
      render();
    });

    grid.addEventListener('click', function (event) {
      const target = event.target.closest('[data-open-prompt]');
      if (!target) return;
      const template = templates.find(function (item) { return item.id === target.dataset.openPrompt; });
      if (template) promptDialog.open(template);
    });

    mobileFilterButton.addEventListener('click', function () {
      const open = !filterPanel.classList.contains('is-open');
      filterPanel.classList.toggle('is-open', open);
      mobileFilterButton.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('filters-open', open);
    });
    document.querySelectorAll('[data-close-filters]').forEach(function (button) { button.addEventListener('click', closeFilters); });

    document.querySelector('[data-open-industries]')?.addEventListener('click', function () {
      if (window.innerWidth <= 900) {
        filterPanel.classList.add('is-open');
        mobileFilterButton.setAttribute('aria-expanded', 'true');
        document.body.classList.add('filters-open');
      }
    });
    document.querySelector('[data-open-functions]')?.addEventListener('click', function () {
      if (window.innerWidth <= 900) {
        filterPanel.classList.add('is-open');
        mobileFilterButton.setAttribute('aria-expanded', 'true');
        document.body.classList.add('filters-open');
      } else setTimeout(function () { document.querySelector('#feature-filters').scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 250);
    });
    document.querySelector('[data-focus-mode]')?.addEventListener('click', function () {
      setTimeout(function () { document.querySelector('#mode-filters').scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 250);
    });

    document.addEventListener('keydown', function (event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        document.querySelector('#template-search').focus();
      }
      if (event.key === 'Escape') closeFilters();
    });

    render();
  }

  function setAllText(root, selector, value) {
    root.querySelectorAll(selector).forEach(function (element) { element.textContent = value; });
  }

  function setupDetail(templates, promptDialog) {
    const root = document.querySelector('[data-detail-root]');
    if (!root) return;
    const requested = new URLSearchParams(window.location.search).get('id');
    const template = templates.find(function (item) { return item.id === requested; }) || templates[0];
    if (!template) {
      root.innerHTML = '<section class="empty-state"><h1>找不到這套作品。</h1><a class="button button-dark" href="index.html#gallery">返回作品索引</a></section>';
      return;
    }

    const number = getNumber(template);
    const palette = getPalette(template);
    const tags = getTemplateTags(template);
    document.title = `${template.name}｜樣板詳情｜全職設計視角`;
    document.querySelector('meta[name="description"]').setAttribute('content', template.description);
    document.querySelector('meta[property="og:title"]').setAttribute('content', `${template.name}｜全職設計視角`);
    document.querySelector('meta[property="og:description"]').setAttribute('content', template.description);
    document.querySelector('meta[property="og:image"]').setAttribute('content', template.previewImage);
    document.querySelector('link[rel="canonical"]').setAttribute('href', `https://example.com/template-detail.html?id=${template.id}`);

    root.style.setProperty('--detail-preview-bg', palette[0]);
    root.style.setProperty('--detail-accent', palette[1]);
    setAllText(root, '[data-detail-id], [data-detail-id-end]', `T${String(number).padStart(3, '0')}`);
    setAllText(root, '[data-detail-mode]', `${labelForMode(template.backgroundMode)} / ${template.colorTheme}`);
    setAllText(root, '[data-detail-title], [data-detail-preview-title]', template.name);
    setAllText(root, '[data-detail-english]', template.englishName);
    setAllText(root, '[data-detail-description]', template.description);
    setAllText(root, '[data-detail-breadcrumb]', `${template.industryCategory} / ${template.englishName}`);
    setAllText(root, '[data-detail-industry]', template.industryCategory);
    setAllText(root, '[data-detail-background]', labelForMode(template.backgroundMode));
    setAllText(root, '[data-detail-layout]', template.layoutType);
    setAllText(root, '[data-detail-color]', template.colorTheme);
    setAllText(root, '[data-detail-preview-industry]', `${template.industry} / ${template.industryCategory}`);
    setAllText(root, '[data-detail-hero]', template.heroPattern);
    setAllText(root, '[data-detail-nav-pattern]', template.navigationPattern);
    setAllText(root, '[data-detail-rhythm]', template.contentRhythm);
    setAllText(root, '[data-detail-url]', `${template.slug}.fullsite.design`);
    setAllText(root, '[data-detail-design-note]', `${template.name} 以「${template.layoutType}」為基礎，將 ${template.contentRhythm.replaceAll('-', ' → ')} 轉成完整的網站閱讀節奏。這套作品與相近產業的差異，不只在色彩，而是資訊如何被依序看見。`);
    setAllText(root, '[data-detail-suitable]', `適合${template.industry.split('・').join('、')}及希望以「${template.layoutType}」建立品牌辨識的團隊。若品牌需要大量交易、會員或後台功能，請另行評估動態系統整合。`);

    const image = root.querySelector('[data-detail-image]');
    image.src = template.previewImage;
    image.alt = `${template.name}：${template.layoutType}的首頁設計預覽`;

    root.querySelector('[data-detail-tags]').innerHTML = tags.slice(0, 7).map(function (tag) {
      return `<div><dt>Tag</dt><dd>${escapeHTML(tag)}</dd></div>`;
    }).join('');
    root.querySelector('[data-detail-industries]').innerHTML = template.industry.split('・').map(function (industry) {
      return `<span>${escapeHTML(industry)}</span>`;
    }).join('');
    root.querySelector('[data-detail-pages]').innerHTML = PAGE_INDEX.map(function (page) {
      const href = `templates/template-${String(number).padStart(3, '0')}-${template.slug}/${page[2]}`;
      return `<li><span>${page[0]}</span><div><h3>${page[1]}</h3><p>${page[3]}</p></div>${template.hasDemo ? `<a href="${href}" aria-label="開啟${page[1]}">↗</a>` : `<code>${page[2]}</code>`}</li>`;
    }).join('');

    root.querySelectorAll('[data-detail-demo], [data-detail-demo-bottom]').forEach(function (link) {
      if (template.hasDemo) {
        link.href = template.demoUrl;
        link.textContent = '預覽完整網站 ↗';
        link.removeAttribute('aria-disabled');
      } else {
        link.href = '#';
        link.textContent = '網站逐頁施工中';
        link.setAttribute('aria-disabled', 'true');
        link.addEventListener('click', function (event) { event.preventDefault(); });
      }
    });
    const visual = root.querySelector('[data-detail-visual]');
    visual.href = template.hasDemo ? template.demoUrl : `#detail-main`;
    if (!template.hasDemo) visual.addEventListener('click', function (event) { event.preventDefault(); });
    root.querySelectorAll('[data-detail-prompt]').forEach(function (button) {
      button.addEventListener('click', function () { promptDialog.open(template); });
    });
    root.querySelector('[data-detail-source]').href = `templates/template-${String(number).padStart(3, '0')}-${template.slug}/assets/img/image-sources.md`;
  }

  document.addEventListener('DOMContentLoaded', async function () {
    setupHeader();
    const promptDialog = setupPromptDialog();
    const templates = (await loadTemplates()).filter(function (template) { return template && !template.isHidden; });
    setupGallery(templates, promptDialog);
    setupDetail(templates, promptDialog);
  });
}());
