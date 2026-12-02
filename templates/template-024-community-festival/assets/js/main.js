(() => {
  const menu = document.querySelector('[data-menu]');
  const nav = document.querySelector('[data-nav]');
  const close = document.querySelector('[data-menu-close]');
  function setMenu(open) {
    nav?.classList.toggle('open', open);
    menu?.setAttribute('aria-expanded', String(open));
    if (open) close?.focus();
  }
  menu?.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  close?.addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  nav?.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  const filters = [...document.querySelectorAll('[data-filter]')];
  const programs = [...document.querySelectorAll('[data-program]')];
  const noResults = document.querySelector('[data-no-results]');
  function filterPrograms() {
    const values = Object.fromEntries(filters.map(f => [f.dataset.filter, f.value]));
    let shown = 0;
    programs.forEach(item => {
      const ok = Object.entries(values).every(([key, value]) => !value || item.dataset[key] === value);
      item.hidden = !ok;
      if (ok) shown++;
    });
    if (noResults) noResults.style.display = shown ? 'none' : 'block';
    const count = document.querySelector('[data-result-count]');
    if (count) count.textContent = `找到 ${shown} 場示意節目`;
  }
  filters.forEach(f => f.addEventListener('change', filterPrograms));

  const forms = document.querySelectorAll('[data-demo-form]');
  forms.forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    const status = form.querySelector('[data-form-status]');
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (status) status.textContent = '已完成示意送出；資料未傳送、未儲存，也未建立正式報名或班表。';
    form.reset();
  }));

  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = '已複製示意地址';
    } catch { button.textContent = '請手動選取地址'; }
  }));
})();
