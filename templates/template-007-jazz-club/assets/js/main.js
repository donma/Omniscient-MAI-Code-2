(() => {
  'use strict';

  const body = document.body;
  const menu = document.querySelector('#mobile-menu');
  const menuToggle = document.querySelector('.menu-toggle');
  const menuClose = document.querySelector('.menu-close');
  const shade = document.querySelector('.menu-shade');
  let lastMenuFocus = null;

  function setMenu(open) {
    if (open) lastMenuFocus = document.activeElement;
    body.classList.toggle('menu-open', open);
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
    shade.hidden = !open;
    if (open) menuClose.focus();
    else if (lastMenuFocus) lastMenuFocus.focus();
  }

  menuToggle?.addEventListener('click', () => menu && setMenu(!menu.classList.contains('is-open')));
  menuClose?.addEventListener('click', () => setMenu(false));
  shade?.addEventListener('click', () => setMenu(false));
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (menu?.classList.contains('is-open')) setMenu(false);
      if (modal && !modal.hidden) closeModal();
    }
    if (event.key === 'Tab' && menu?.classList.contains('is-open')) {
      const items = [...menu.querySelectorAll('button, a[href]')];
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  document.querySelectorAll('[data-faq]').forEach(button => button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const open = item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
  }));
  document.querySelectorAll('[data-demo-form]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    let note = form.querySelector('.form-success');
    if (!note) { note = document.createElement('p'); note.className = 'form-success'; note.setAttribute('role','status'); form.append(note); }
    note.textContent = '已完成示意送出。本頁不會傳送、儲存或追蹤任何個人資料。';
    form.reset();
  }));

  document.querySelectorAll('.sound-track').forEach(track => {
    track.addEventListener('click', () => {
      const selected = !track.classList.contains('is-active');
      document.querySelectorAll('.sound-track').forEach(item => {
        const active = item === track && selected;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
        item.querySelector('.track-play').textContent = active ? 'Ⅱ' : '▶';
      });
      const name = track.querySelector('.track-name strong').textContent;
      document.querySelector('.audio-notice').textContent = selected
        ? `「${name}」為無聲示意；正式版將提供音訊、來源與逐字稿。`
        : '目前為無聲示意波形，不含任何錄音。';
    });
  });

  const modal = document.querySelector('.reservation-modal');
  const reserveOpen = document.querySelector('#reserve-open');
  const modalClose = document.querySelector('.modal-close');
  const modalDone = document.querySelector('.modal-done');
  let previousFocus;

  function openModal() {
    previousFocus = document.activeElement;
    modal.hidden = false;
    body.classList.add('menu-open');
    modalClose.focus();
  }
  function closeModal() {
    modal.hidden = true;
    body.classList.remove('menu-open');
    if (previousFocus) previousFocus.focus();
  }
  reserveOpen?.addEventListener('click', openModal);
  modalClose?.addEventListener('click', closeModal);
  modalDone?.addEventListener('click', closeModal);
  modal?.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  modal?.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    if (event.shiftKey && document.activeElement === modalClose) { event.preventDefault(); modalDone.focus(); }
    else if (!event.shiftKey && document.activeElement === modalDone) { event.preventDefault(); modalClose.focus(); }
  });
})();
