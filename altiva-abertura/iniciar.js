(() => {
  const script = document.currentScript;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!script || reduced.matches || document.querySelector('.altiva-loader-final')) return;

  const overlay = document.createElement('div');
  overlay.className = 'altiva-loader-final';
  const frame = document.createElement('iframe');
  frame.title = 'Abertura ALTIVA';
  frame.src = new URL('./altiva-iridescence.html', script.src).href;
  overlay.append(frame);

  const root = document.documentElement;
  const listeners = new AbortController();
  const options = {signal: listeners.signal};
  let sceneDone = false;
  let siteReady = document.readyState === 'complete';
  let closing = false;
  let localTimer;

  function close(immediate = false) {
    if (closing) return;
    closing = true;
    clearTimeout(deadline);
    clearTimeout(localTimer);
    listeners.abort();
    root.classList.remove('altiva-loader-lock');
    // avisa o site para começar a entrada do topo
    document.dispatchEvent(new CustomEvent('altiva:abertura-fim'));
    if (immediate || reduced.matches) {
      overlay.remove();
      return;
    }
    overlay.classList.add('altiva-loader-leaving');
    overlay.setAttribute('inert', '');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.addEventListener('transitionend', event => {
      if (event.target === overlay && event.propertyName === 'clip-path') overlay.remove();
    });
    setTimeout(() => overlay.remove(), 1200);
  }

  function revealIfReady() {
    if (sceneDone && siteReady) close();
  }

  function skipOnEscape(event) {
    if (event.key === 'Escape') close();
  }

  const deadline = setTimeout(close, 12000);
  window.addEventListener('load', () => {
    siteReady = true;
    revealIfReady();
  }, options);
  document.addEventListener('keydown', skipOnEscape, options);
  reduced.addEventListener('change', () => {
    if (reduced.matches) close(true);
  }, options);
  frame.addEventListener('load', () => {
    let scene;
    try { scene = frame.contentDocument; } catch { /* file:// preview */ }
    if (!scene) {
      localTimer = setTimeout(() => {
        sceneDone = true;
        revealIfReady();
      }, 4300);
      return;
    }
    scene.addEventListener('altiva:intro-end', event => {
      if (event.detail?.reason === 'skipped') return close();
      sceneDone = true;
      revealIfReady();
    }, options);
    scene.addEventListener('keydown', skipOnEscape, options);
    const intro = scene.querySelector('.intro');
    if (!intro) return close();
    sceneDone = intro.dataset.phase === 'done';
    revealIfReady();
  }, options);

  root.classList.add('altiva-loader-lock');
  document.body.prepend(overlay);
})();
