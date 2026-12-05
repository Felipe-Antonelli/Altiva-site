// ALTIVA — interações do site
// WhatsApp da ALTIVA (DDI + DDD + número, só dígitos) — Kalebe Miguel
const WHATSAPP = '5544998129956';

document.documentElement.classList.add('js');

const nav = document.getElementById('nav');
const toggle = document.getElementById('toggle');

// Fundo da navegação ao rolar
const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Menu mobile
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});
document.querySelectorAll('#menu a').forEach((a) =>
  a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Entrada do topo: título palavra por palavra, logo e navegação.
// Espera a abertura animada terminar (quando ela existe).
const heroTitle = document.querySelector('.hero__title');
let wordIndex = 0;
const splitWords = (node) => {
  [...node.childNodes].forEach((child) => {
    if (child.nodeType === Node.ELEMENT_NODE) return splitWords(child);
    if (child.nodeType !== Node.TEXT_NODE || !child.textContent.trim()) return;
    const frag = document.createDocumentFragment();
    child.textContent.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) return frag.append(' ');
      const w = document.createElement('span');
      w.className = 'w';
      const inner = document.createElement('span');
      inner.textContent = part;
      inner.style.transitionDelay = `${180 + wordIndex++ * 55}ms`;
      w.append(inner);
      frag.append(w);
    });
    child.replaceWith(frag);
  });
};
heroTitle.setAttribute('aria-label', heroTitle.textContent.replace(/\s+/g, ' ').trim());
splitWords(heroTitle);
heroTitle.classList.remove('reveal');

let heroStarted = false;
const startHero = () => {
  if (heroStarted) return;
  heroStarted = true;
  document.documentElement.classList.add('site-in');
  document.querySelectorAll('.hero .reveal').forEach((el, i) => {
    el.style.transitionDelay = `${[0, 650, 800][i] ?? 900}ms`;
    el.classList.add('is-visible');
  });
};
if (document.querySelector('.altiva-loader-final')) {
  document.addEventListener('altiva:abertura-fim', () => setTimeout(startHero, 220), { once: true });
  setTimeout(startHero, 14000); // segurança
} else {
  requestAnimationFrame(startHero);
}

// Logo que acompanha a página inteira.
// Começa grande no topo (no lugar de .hero__logo), viaja girando até o canto
// e fica lá como um selo: mostra quanto da página foi lido, muda de cor conforme
// o fundo, abre as peças com o mouse ou rolagem rápida e, ao clicar, volta ao topo.
const hero = document.querySelector('.hero');
const spot = document.querySelector('.hero__logo');
const floatEl = spot && spot.querySelector('.hero__logo-float');
if (hero && spot && floatEl) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const flogo = document.createElement('a');
  flogo.className = 'flogo';
  flogo.href = '#topo';
  flogo.tabIndex = -1;
  flogo.setAttribute('aria-label', 'Voltar ao topo');
  flogo.innerHTML =
    '<span class="flogo__badge"></span>' +
    '<svg class="flogo__ring" viewBox="0 0 100 100" aria-hidden="true">' +
    '<circle class="track" cx="50" cy="50" r="48"/><circle class="bar" cx="50" cy="50" r="48" pathLength="100"/></svg>';
  flogo.append(floatEl);
  document.body.append(flogo);
  const tilt = flogo.querySelector('.hero__logo-tilt');
  const bar = flogo.querySelector('.bar');

  let startX = 0, startY = 0, size = 1, dockSize = 54, dockX = 0, dockY = 0;
  let curX = 0, curY = 0, curS = 1;
  const measure = () => {
    const r = spot.getBoundingClientRect();
    startX = r.left;
    startY = r.top + window.scrollY;
    size = r.width || 1;
    flogo.style.width = flogo.style.height = `${size}px`;
  };
  // o canto é recalculado a cada quadro (a barra do navegador no celular muda a altura)
  const dock = () => {
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const small = vw <= 860;
    dockSize = small ? 40 : 56;
    const margin = small ? 26 : 44; // o selo passa 24% da logo para fora
    dockX = vw - dockSize - margin;
    dockY = vh - dockSize - margin;
  };

  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  let spread = 0, speedSpread = 0, hover = false;
  let lastY = window.scrollY, lastTime = performance.now();
  let tone = '';

  const render = () => {
    dock();
    const y = window.scrollY;
    const raw = Math.min(Math.max(y / (hero.offsetHeight * 0.8), 0), 1);
    const t = ease(raw);
    const s = 1 + (dockSize / size - 1) * t;
    const x = startX + (dockX - startX) * t;
    const top = startY + (dockY - startY) * t - Math.sin(Math.PI * t) * 70; // leve arco no caminho
    const docked = raw >= 1;
    const spin = calm.matches ? 0 : t * 360 + (docked ? Math.sin(y / 240) * 12 : 0);
    const tx = x + (size * s) / 2 - size / 2;
    const ty = top + (size * s) / 2 - size / 2;
    curX = x; curY = top; curS = s;
    flogo.style.transform = `translate(${tx}px, ${ty}px) scale(${s}) rotate(${spin}deg)`;
    flogo.style.setProperty('--t', t.toFixed(3));
    flogo.classList.toggle('is-docked', docked);
    flogo.tabIndex = docked ? 0 : -1;

    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.strokeDashoffset = String(100 - (max > 0 ? Math.min(y / max, 1) : 0) * 100);

    // cor do selo conforme o fundo que está atrás dele
    let next = '';
    if (docked) {
      const under = document
        .elementsFromPoint(x + dockSize / 2, top + dockSize / 2)
        .find((el) => !flogo.contains(el) && el.matches('section, .ticker, footer'));
      if (under && under.matches('.section--light')) next = 'on-light';
      else if (under && (under.matches('.section--cherry') || under.matches('.ticker'))) next = 'on-cherry';
    }
    if (next !== tone) {
      flogo.classList.remove('on-light', 'on-cherry');
      if (next) flogo.classList.add(next);
      tone = next;
    }
  };

  // abre as peças (mouse por cima ou rolagem rápida) e vai fechando sozinha
  let loop = 0;
  const animate = () => {
    loop = 0;
    speedSpread *= 0.9;
    const target = Math.max(hover ? 1 : 0, speedSpread);
    spread += (target - spread) * 0.25;
    if (Math.abs(target - spread) < 0.005) spread = target;
    flogo.style.setProperty('--s', spread.toFixed(3));
    if (spread > 0.005 || speedSpread > 0.005 || hover) loop = requestAnimationFrame(animate);
  };
  const kick = () => { if (!loop) loop = requestAnimationFrame(animate); };

  let frame = 0;
  const onScroll = () => {
    const now = performance.now();
    const dy = Math.abs(window.scrollY - lastY);
    const dt = Math.max(now - lastTime, 1);
    lastY = window.scrollY; lastTime = now;
    if (!calm.matches) {
      speedSpread = Math.max(speedSpread, Math.min(dy / dt / 4, 1));
      kick();
    }
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; render(); });
  };
  const refresh = () => { measure(); render(); };

  refresh();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', refresh);
  window.addEventListener('load', refresh);
  document.addEventListener('altiva:abertura-fim', () => setTimeout(refresh, 50));
  if ('ResizeObserver' in window) new ResizeObserver(refresh).observe(hero);

  // segue o mouse e abre as peças quando ele passa por cima
  window.addEventListener('pointermove', (ev) => {
    if (ev.pointerType === 'touch' || calm.matches) return;
    const box = size * curS;
    const cx = curX + box / 2;
    const cy = curY + box / 2;
    const nx = Math.max(-1, Math.min(1, (ev.clientX - cx) / (window.innerWidth / 2)));
    const ny = Math.max(-1, Math.min(1, (ev.clientY - cy) / (window.innerHeight / 2)));
    tilt.style.setProperty('--ry', `${nx * 16}deg`);
    tilt.style.setProperty('--rx', `${ny * -12}deg`);
    const near = Math.hypot(ev.clientX - cx, ev.clientY - cy) < box * 0.62;
    if (near !== hover) {
      hover = near;
      flogo.classList.toggle('is-hover', near);
      kick();
    }
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => {
    tilt.style.setProperty('--ry', '0deg');
    tilt.style.setProperty('--rx', '0deg');
    hover = false;
    flogo.classList.remove('is-hover');
    kick();
  });

  // no celular: tocar na logo abre as peças por um instante
  window.addEventListener('touchstart', (ev) => {
    const p = ev.touches[0];
    const box = size * curS;
    if (p.clientX < curX || p.clientX > curX + box || p.clientY < curY || p.clientY > curY + box) return;
    hover = true;
    flogo.classList.add('is-hover');
    kick();
    setTimeout(() => { hover = false; flogo.classList.remove('is-hover'); kick(); }, 900);
  }, { passive: true });
}

// Animação de entrada das demais seções
const items = document.querySelectorAll('.reveal:not(.hero .reveal)');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const siblings = [...e.target.parentElement.children].filter((c) => c.classList.contains('reveal'));
        e.target.style.transitionDelay = `${Math.min(siblings.indexOf(e.target), 5) * 90}ms`;
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add('is-visible'));
}

// Formulário → WhatsApp
const form = document.getElementById('form');
const err = document.getElementById('formError');
form.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const missing = ['nome', 'empresa'].filter((k) => !String(data[k] || '').trim());
  form.querySelectorAll('.field').forEach((f) => f.classList.remove('has-error'));
  missing.forEach((k) => form.querySelector(`#${k}`).parentElement.classList.add('has-error'));
  if (missing.length) {
    err.textContent = 'Preencha seu nome e o nome da empresa.';
    return;
  }
  err.textContent = '';
  const msg =
    `Olá, ALTIVA! Gostaria de agendar um diagnóstico.\n\n` +
    `Nome: ${data.nome}\nEmpresa: ${data.empresa}\nSegmento: ${data.segmento}` +
    (data.mensagem ? `\nDesafio: ${data.mensagem}` : '');
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});

document.getElementById('ano').textContent = new Date().getFullYear();
