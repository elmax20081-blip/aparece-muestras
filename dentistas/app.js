/* Clínica Dental Ejemplo · Plantilla Aparece */
(() => {
  // WhatsApp de la clínica (52 + 10 dígitos). En la muestra: el de Max, para que quien la pruebe le escriba a él.
  const WA = '526441591093';
  const waUrl = (text) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* Enlaces de WhatsApp */
  $$('[data-wa]').forEach((a) => { a.href = waUrl(a.dataset.wa); });

  /* Header sólido, barra de progreso y botón flotante */
  const header = $('.site-header');
  const bar = $('.progress span');
  const waFloat = $('.wa-float');
  const hero = $('.hero');
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-solid', y > 24);
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    waFloat.classList.toggle('is-on', y > hero.offsetHeight * 0.7);
    parallax();
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', () => requestAnimationFrame(onScroll));

  /* Parallax moderado en fotografías grandes (solo escritorio y con movimiento) */
  const plx = $$('[data-parallax]');
  function parallax() {
    if (reduce.matches || innerWidth <= 860) { plx.forEach((img) => { img.style.translate = ''; }); return; }
    plx.forEach((img) => {
      const box = img.parentElement.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) return;
      const p = (box.top + box.height / 2 - innerHeight / 2) / innerHeight;
      img.style.translate = `0 ${(-p * parseFloat(img.dataset.parallax) * 100).toFixed(2)}%`;
    });
  }

  /* Aparición progresiva */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  const groups = new Map();
  $$('.reveal').forEach((el) => {
    const parent = el.parentElement;
    const i = groups.get(parent) || 0;
    groups.set(parent, i + 1);
    el.style.setProperty('--d', `${Math.min(i, 6) * 0.08}s`);
    io.observe(el);
  });
  $$('.img-reveal, .steps').forEach((el) => io.observe(el));

  /* Enlace activo del menú */
  const navLinks = $$('.main-nav a');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks.forEach((a) => a.setAttribute('aria-current', String(a.getAttribute('href') === `#${e.target.id}`)));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['inicio', 'nosotros', 'tratamientos', 'especialistas', 'instalaciones', 'contacto'].forEach((id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

  /* Menú móvil */
  const menuBtn = $('.menu-btn');
  const menu = $('#menu-movil');
  const setMenu = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    document.body.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('is-open')); setTimeout(() => $('a', menu).focus(), 300); }
    else { menu.classList.remove('is-open'); setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 700); }
  };
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); menuBtn.focus(); } });
  addEventListener('resize', () => { if (innerWidth > 1080 && document.body.classList.contains('menu-open')) setMenu(false); });

  /* Ventana de cada tratamiento */
  const TR = {
    sonrisa: { t: 'Diseño de sonrisa', img: 'photo-1489278353717-f64c6ee8a4d2', p: 'Analizamos tu rostro, tus labios y tus dientes con fotografías clínicas. Con eso proponemos forma, color y proporción, y te mostramos una simulación antes de empezar.', f: [['Para quién', 'Dientes desgastados, manchados, separados o de tamaños distintos'], ['Sesiones', 'De 2 a 4, según el plan'], ['Incluye', 'Fotografías, simulación y plan por escrito'], ['Precio', 'Se confirma en tu valoración']] },
    ortodoncia: { t: 'Ortodoncia', img: 'photo-1564420228450-d9a5bc8d6565', p: 'Alineamos tus dientes y corregimos la mordida con brackets metálicos, estéticos o alineadores transparentes. Revisamos tu avance cada mes.', f: [['Opciones', 'Brackets metálicos, estéticos o alineadores'], ['Duración', 'De 12 a 24 meses, según el caso'], ['Pagos', 'Mensualidades y meses sin intereses'], ['Precio', 'Desde $1,200 al mes']] },
    implantes: { t: 'Implantes dentales', img: 'photo-1771442873035-474765b40ac6', p: 'Un implante reemplaza la raíz de un diente perdido y sostiene una corona fija. Antes de colocarlo revisamos el hueso con radiografía.', f: [['Para quién', 'Quien perdió una o varias piezas'], ['Proceso', 'Valoración, colocación, cicatrización y corona'], ['Tiempo', 'De 3 a 6 meses en total'], ['Precio', 'Se confirma en tu valoración']] },
    blanqueamiento: { t: 'Blanqueamiento', img: 'photo-1677026010083-78ec7f1b84ed', p: 'Aclaramos el tono de tus dientes en consultorio, con protección de encías. Antes revisamos que no haya caries ni sensibilidad que tratar primero.', f: [['Sesiones', '1 o 2 en consultorio'], ['Duración', 'Alrededor de 1 hora por sesión'], ['Cuidados', 'Indicaciones de comida por 48 horas'], ['Precio', 'Desde $2,500']] },
    limpieza: { t: 'Limpieza dental', img: 'photo-1606811856475-5e6fcdc6e509', p: 'Retiramos el sarro y la placa que el cepillo no alcanza, pulimos y revisamos dientes y encías. Recomendada cada 6 meses.', f: [['Duración', 'De 40 a 60 minutos'], ['Incluye', 'Revisión completa y recomendaciones'], ['Frecuencia', 'Cada 6 meses'], ['Precio', 'Desde $450']] },
    endodoncia: { t: 'Endodoncia', img: 'photo-1588776814546-1ffcf47267a5', p: 'Cuando el nervio de un diente se inflama o se infecta, lo limpiamos y sellamos para conservar el diente y quitar el dolor.', f: [['Señales', 'Dolor al morder, al frío o al calor'], ['Sesiones', '1 o 2, con anestesia local'], ['Después', 'Corona o resina para proteger el diente'], ['Precio', 'Se confirma en tu valoración']] },
    infantil: { t: 'Odontología infantil', img: 'photo-1631051103633-24959376b92d', p: 'Primeras visitas cortas y tranquilas para que los niños se acostumbren. Revisamos crecimiento, caries y hábitos, y explicamos todo a su medida.', f: [['Edad', 'Desde los 3 años'], ['Incluye', 'Revisión, limpieza y aplicación de flúor'], ['Para papás', 'Guía de cepillado y alimentación'], ['Precio', 'Se confirma en tu valoración']] },
    protesis: { t: 'Prótesis dentales', img: 'photo-1593022356769-11f762e25ed9', p: 'Coronas, puentes y prótesis removibles hechas a la medida de tu boca para que vuelvas a masticar y sonreír con comodidad.', f: [['Opciones', 'Coronas, puentes y prótesis removibles'], ['Proceso', 'Toma de medidas, prueba y ajuste'], ['Tiempo', 'De 2 a 4 semanas'], ['Precio', 'Se confirma en tu valoración']] },
    estetica: { t: 'Estética dental', img: 'photo-1609840114035-3c981b782dfe', p: 'Resinas del color de tu diente, carillas y contorneado para corregir detalles que te incomodan al sonreír, sin tratamientos de más.', f: [['Opciones', 'Resinas, carillas y contorneado'], ['Sesiones', '1 a 3, según el detalle'], ['Resultado', 'Natural, del tono de tus dientes'], ['Precio', 'Resina estética desde $600']] },
  };
  const modal = $('#tr-modal');
  const treatSelect = $('#f-treat');
  let lastFocus = null;
  $$('[data-tr]').forEach((btn) => btn.addEventListener('click', () => {
    const d = TR[btn.dataset.tr];
    if (!d) return;
    lastFocus = btn;
    $('#m-img').src = `https://images.unsplash.com/${d.img}?w=900&q=70&auto=format`;
    $('#m-img').alt = '';
    $('#m-title').textContent = d.t;
    $('#m-text').textContent = d.p;
    $('#m-facts').innerHTML = '';
    d.f.forEach(([k, v]) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt'); dt.textContent = k;
      const dd = document.createElement('dd'); dd.textContent = v;
      row.append(dt, dd); $('#m-facts').append(row);
    });
    $('#m-cta').dataset.treat = d.t;
    modal.showModal();
  }));
  $('#m-cta').addEventListener('click', (e) => {
    const t = e.currentTarget.dataset.treat;
    if (t) treatSelect.value = t;
    modal.close();
  });
  modal.addEventListener('close', () => { if (lastFocus && !document.activeElement?.closest('#contacto')) lastFocus.focus({ preventScroll: true }); });
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });

  /* Galería ampliada */
  const items = $$('.g-item');
  const lb = $('#lightbox');
  const lbImg = $('#lb-img');
  let idx = 0;
  const show = (i) => {
    idx = (i + items.length) % items.length;
    const it = items[idx];
    lbImg.src = it.dataset.full;
    lbImg.alt = $('img', it).alt;
    $('#lb-count').textContent = `${idx + 1} / ${items.length}`;
  };
  items.forEach((it, i) => it.addEventListener('click', () => { lastFocus = it; show(i); lb.showModal(); }));
  $('.lb-prev').addEventListener('click', () => show(idx - 1));
  $('.lb-next').addEventListener('click', () => show(idx + 1));
  lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(idx - 1); if (e.key === 'ArrowRight') show(idx + 1); });
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener('close', () => lastFocus && lastFocus.focus({ preventScroll: true }));
  let tx = null;
  lb.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); tx = null; });

  /* Aviso de privacidad */
  $$('[data-open]').forEach((b) => b.addEventListener('click', () => { const d = document.getElementById(b.dataset.open); lastFocus = b; d.showModal(); }));
  $('#privacidad').addEventListener('click', (e) => { if (e.target.id === 'privacidad') e.target.close(); });

  /* Formulario de cita → mensaje de WhatsApp */
  const form = $('#booking');
  const done = $('#form-done');
  const fName = $('#f-name');
  const fPhone = $('#f-phone');
  const setErr = (input, errId, bad) => {
    input.setAttribute('aria-invalid', String(bad));
    if (bad) input.setAttribute('aria-describedby', errId); else input.removeAttribute('aria-describedby');
    document.getElementById(errId).hidden = !bad;
  };
  fName.addEventListener('input', () => { if (fName.value.trim()) setErr(fName, 'e-name', false); });
  fPhone.addEventListener('input', () => { if (fPhone.value.replace(/\D/g, '').length >= 10) setErr(fPhone, 'e-phone', false); });
  const today = new Date();
  $('#f-date').min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = fName.value.trim();
    const phone = fPhone.value.replace(/\D/g, '');
    const badName = !name;
    const badPhone = phone.length < 10;
    setErr(fName, 'e-name', badName);
    setErr(fPhone, 'e-phone', badPhone);
    if (badName || badPhone) { (badName ? fName : fPhone).focus(); return; }

    form.classList.add('is-loading');
    const dateVal = $('#f-date').value;
    let dia = 'cuando haya espacio';
    if (dateVal) {
      const [y, m, d] = dateVal.split('-').map(Number);
      dia = 'el ' + new Date(y, m - 1, d).toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
    }
    const horario = (form.querySelector('input[name="horario"]:checked') || {}).value || 'mañana';
    const comment = $('#f-msg').value.trim();
    const msg = `Hola, soy ${name}. Quiero una cita para ${treatSelect.value}, ${dia}, por la ${horario}. Mi teléfono es ${phone}.` + (comment ? `\n${comment}` : '');

    setTimeout(() => {
      form.classList.remove('is-loading');
      $('#done-msg').textContent = msg;
      $('#done-wa').href = waUrl(msg);
      done.hidden = false;
      done.focus({ preventScroll: true });
      done.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'nearest' });
    }, 650);
  });

  onScroll();
})();
