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

// Logo do topo: segue o mouse, abre as peças ao passar por cima e desce com a rolagem
const hero = document.querySelector('.hero');
const logo = document.querySelector('.hero__logo');
const tilt = document.querySelector('.hero__logo-tilt');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
if (hero && logo && !calm.matches) {
  let ticking = false;
  const onHeroScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const p = Math.min(Math.max(window.scrollY / hero.offsetHeight, 0), 1);
      logo.style.setProperty('--p', p.toFixed(4));
      ticking = false;
    });
  };
  onHeroScroll();
  window.addEventListener('scroll', onHeroScroll, { passive: true });

  hero.addEventListener('pointermove', (ev) => {
    if (ev.pointerType === 'touch') return;
    const r = logo.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const nx = Math.max(-1, Math.min(1, (ev.clientX - cx) / (window.innerWidth / 2)));
    const ny = Math.max(-1, Math.min(1, (ev.clientY - cy) / (window.innerHeight / 2)));
    tilt.style.setProperty('--ry', `${nx * 16}deg`);
    tilt.style.setProperty('--rx', `${ny * -12}deg`);
    const near = Math.hypot(ev.clientX - cx, ev.clientY - cy) < r.width * 0.55;
    logo.classList.toggle('is-hover', near);
  });
  hero.addEventListener('pointerleave', () => {
    tilt.style.setProperty('--ry', '0deg');
    tilt.style.setProperty('--rx', '0deg');
    logo.classList.remove('is-hover');
  });
  // no celular: tocar na logo abre as peças por um instante
  hero.addEventListener('touchstart', (ev) => {
    const t = ev.touches[0];
    const r = logo.getBoundingClientRect();
    if (t.clientX < r.left || t.clientX > r.right || t.clientY < r.top || t.clientY > r.bottom) return;
    logo.classList.add('is-hover');
    setTimeout(() => logo.classList.remove('is-hover'), 900);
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
