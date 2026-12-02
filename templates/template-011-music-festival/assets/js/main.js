(() => {
  'use strict';

  const menuButton = document.querySelector('[data-menu]');
  const navigation = document.querySelector('[data-nav]');

  const setMenu = (open) => {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  };

  menuButton?.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  navigation?.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  const tabs = [...document.querySelectorAll('[data-day]')];
  const selectDay = (tab, focus = false) => {
    const day = tab.dataset.day;
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    document.querySelectorAll('[data-panel]').forEach((panel) => {
      panel.hidden = panel.dataset.panel !== day;
    });
    if (focus) tab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectDay(tab));
    tab.addEventListener('keydown', (event) => {
      let nextIndex = index;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;
      else return;
      event.preventDefault();
      selectDay(tabs[nextIndex], true);
    });
  });

  const countdown = document.querySelector('[data-countdown]');
  if (countdown) {
    const target = new Date(countdown.dataset.target).getTime();
    const units = {
      days: Math.floor(1000 * 60 * 60 * 24),
      hours: Math.floor(1000 * 60 * 60),
      minutes: Math.floor(1000 * 60),
      seconds: 1000
    };
    const output = Object.fromEntries(
      Object.keys(units).map((unit) => [unit, countdown.querySelector(`[data-${unit}]`)])
    );
    let timer = null;
    const renderCountdown = () => {
      const remaining = Math.max(0, target - Date.now());
      const values = Object.fromEntries(
        Object.entries(units).map(([unit, duration]) => [unit, Math.floor(remaining / duration) % (unit === 'days' ? Infinity : unit === 'hours' ? 24 : 60)])
      );
      Object.entries(output).forEach(([unit, element]) => {
        if (element) element.textContent = String(values[unit]).padStart(unit === 'days' ? 3 : 2, '0');
      });
      if (remaining === 0) {
        countdown.setAttribute('aria-label', '活動已開始');
        if (timer) clearInterval(timer);
      }
    };
    renderCountdown();
    timer = setInterval(renderCountdown, 1000);
  }

  const dialog = document.querySelector('[data-ticket-dialog]');
  const ticketName = document.querySelector('[data-ticket-name]');
  document.querySelectorAll('[data-ticket]').forEach((button) => {
    button.addEventListener('click', () => {
      if (ticketName) ticketName.textContent = button.dataset.ticket;
      if (dialog?.showModal) dialog.showModal();
    });
  });
  document.querySelectorAll('[data-dialog-close]').forEach((button) => {
    button.addEventListener('click', () => dialog?.close());
  });
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
