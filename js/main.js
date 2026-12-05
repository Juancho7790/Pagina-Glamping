const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const nav = $('.nav'), menu = $('.menu'), burger = $('.burger');
const setMenu = o => { menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
onScroll(); addEventListener('scroll', onScroll, { passive: true });
burger.onclick = () => setMenu(!menu.classList.contains('open'));
$$('.menu a').forEach(a => a.onclick = () => setMenu(false));

// Fechas: mínimo hoy (hora local) y salida posterior a la entrada
const hoy = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
[['#e1', '#s1'], ['#e2', '#s2']].forEach(([a, b]) => {
  const e = $(a), s = $(b); e.min = s.min = hoy;
  e.onchange = () => { s.min = e.value || hoy; if (s.value && s.value < s.min) s.value = ''; };
});

// Barra del hero -> WhatsApp con los datos prellenados
const fd = v => v.split('-').reverse().join('/');
$('.strip').onsubmit = e => {
  e.preventDefault();
  const msg = `¡Hola! Vengo de la página web. Quiero consultar disponibilidad del ${fd($('#e1').value)} al ${fd($('#s1').value)} para ${$('#g1').value} huésped(es).`;
  open('https://wa.me/573137091362?text=' + encodeURIComponent(msg), '_blank', 'noopener');
};

// Formulario -> Formspree
const f = $('.res'), m = $('.msg');
f.onsubmit = async e => {
  e.preventDefault();
  const b = f.querySelector('button[type=submit]'); b.disabled = true; m.textContent = 'Enviando…';
  try {
    const r = await fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
    if (!r.ok) throw 0;
    f.reset(); m.textContent = '¡Listo! Te escribiremos por WhatsApp o correo para confirmar tu estadía.';
  } catch { m.textContent = 'No pudimos enviar la solicitud. Inténtalo de nuevo o escríbenos por WhatsApp.'; }
  b.disabled = false;
};

// Galería + lightbox
const items = $$('.gal button'), lb = $('.lb'), li = $('.lb img'); let k = 0;
const show = i => { k = (i + items.length) % items.length; li.src = items[k].dataset.src; li.alt = items[k].querySelector('img').alt; };
const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
items.forEach((b, i) => b.onclick = () => { show(i); lb.classList.add('open'); document.body.style.overflow = 'hidden'; });
$('.lb .x').onclick = close; $('.lb .p').onclick = () => show(k - 1); $('.lb .n').onclick = () => show(k + 1);
lb.onclick = e => { if (e.target === lb) close(); };
addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(k + 1); if (e.key === 'ArrowLeft') show(k - 1);
});
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .1 });
items.forEach(b => io.observe(b));
$('#y').textContent = new Date().getFullYear();