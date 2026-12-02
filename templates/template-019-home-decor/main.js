(() => {
  const menuButton = document.querySelector('.menu-button');
  const menu = document.querySelector('.main-nav');
  if (menuButton && menu) {
    const closeMenu = () => { menu.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.textContent = '選單'; };
    menuButton.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.textContent = open ? '關閉' : '選單';
    });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeMenu(); menuButton.focus(); } });
    menu.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  }
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: .08 }) : null;
  document.querySelectorAll('.reveal').forEach(node => observer ? observer.observe(node) : node.classList.add('visible'));
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(item => item.classList.toggle('active', item === button));
    const filter = button.dataset.filter;
    document.querySelectorAll('[data-category]').forEach(item => { item.hidden = filter !== '全部' && item.dataset.category !== filter; });
  }));
  const form = document.querySelector('[data-demo-form]');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      const error = field.closest('label, .field-group')?.querySelector('.error') || field.parentElement.querySelector('.error');
      const ok = field.checkValidity();
      field.setAttribute('aria-invalid', String(!ok));
      if (error) error.classList.toggle('show', !ok);
      valid = valid && ok;
    });
    if (!valid) { form.querySelector('[aria-invalid="true"]')?.focus(); return; }
    const success = form.querySelector('.success');
    if (success) { success.classList.add('show'); success.focus(); }
    form.reset();
  });
  document.querySelectorAll('[data-year]').forEach(node => { node.textContent = new Date().getFullYear(); });
})();
