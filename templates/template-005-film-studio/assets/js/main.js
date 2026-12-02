(() => {
  'use strict';

  const menuButton = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('#mobile-menu');

  function setMenu(open) {
    if (!menuButton || !mobileMenu) return;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
    mobileMenu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
  }

  menuButton?.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  mobileMenu?.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setMenu(false);
  });

  const stage = document.querySelector('[data-reel]');
  const toggle = document.querySelector('[data-reel-toggle]');
  const loopState = document.querySelector('[data-loop-state]');
  const timecode = document.querySelector('[data-timecode]');
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reelPlaying = !motionQuery.matches;
  let elapsedFrames = 0;
  let frameTimer;

  function showFrameTime() {
    if (!timecode) return;
    const seconds = Math.floor(elapsedFrames / 24);
    const minutes = Math.floor(seconds / 60);
    const frames = elapsedFrames % 24;
    timecode.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}:${String(frames).padStart(2, '0')}:00`;
  }

  function applyPlayback() {
    clearInterval(frameTimer);
    stage?.classList.toggle('is-paused', !reelPlaying);
    document.querySelector('.reel')?.classList.toggle('paused', !reelPlaying);
    if (loopState) loopState.textContent = reelPlaying ? '播放中' : '已暫停';
    if (toggle) {
      toggle.textContent = reelPlaying ? 'Ⅱ 暫停預覽' : '▶ 繼續播放';
      toggle.setAttribute('aria-label', reelPlaying ? '暫停循環預覽' : '播放循環預覽');
    }
    if (reelPlaying) {
      frameTimer = setInterval(() => {
        elapsedFrames = (elapsedFrames + 1) % (18 * 24);
        showFrameTime();
      }, 1000 / 24);
    }
  }

  toggle?.addEventListener('click', () => {
    reelPlaying = !reelPlaying;
    applyPlayback();
  });
  motionQuery.addEventListener?.('change', event => {
    reelPlaying = !event.matches;
    applyPlayback();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInterval(frameTimer);
    else applyPlayback();
  });
  applyPlayback();

  const filters = document.querySelectorAll('[data-filter]');
  const works = document.querySelectorAll('[data-category]');
  filters.forEach(button => {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      filters.forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      works.forEach(work => work.classList.toggle('filtered-out', category !== 'all' && work.dataset.category !== category));
    });
  });

  const navLinks = [...document.querySelectorAll('.desktop-nav a')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => link.toggleAttribute('aria-current', link.hash === `#${entry.target.id}`));
      });
    }, { rootMargin: '-30% 0px -60%', threshold: 0 });
    document.querySelectorAll('#top, #studio, #services, #works, #notes, #contact').forEach(section => observer.observe(section));
  }
})();
