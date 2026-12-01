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

// Animação de entrada
const items = document.querySelectorAll('.reveal');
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
