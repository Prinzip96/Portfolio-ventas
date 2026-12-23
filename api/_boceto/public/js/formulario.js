/* Formulario corto de boceto · estudiojota.es/boceto */
(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const BASE = document.documentElement.dataset.base || '';
  const KEY = 'boceto:corto';
  const form = $('#f'), btn = $('#send'), texto = $('#send span');
  const q = new URLSearchParams(location.search);
  const PACKS = { escaparate: 'Escaparate', negocio: 'Web de negocio', reservas: 'Reservas', tienda: 'Tienda' };
  let pack = (q.get('pack') || '').toLowerCase();
  if (!Object.hasOwn(PACKS, pack)) pack = '';
  // De dónde viene la visita (?o=bio, ?o=reel, ?o=dm…)
  const origen = (() => {
    const o = (q.get('o') || q.get('utm_source') || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 24);
    try { if (o) sessionStorage.setItem('boceto:o', o); return o || sessionStorage.getItem('boceto:o') || ''; } catch (e) { return o; }
  })();

  // Embudo anónimo: 1 = abre la página, 2 = empieza a escribir
  const visto = {};
  function paso(n) {
    if (visto[n]) return; visto[n] = true;
    try { if (sessionStorage.getItem('boceto:paso' + n)) return; sessionStorage.setItem('boceto:paso' + n, '1'); } catch (e) { /* sin almacenamiento */ }
    fetch(BASE + '/api/paso', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ paso: n, origen }), keepalive: true }).catch(() => {});
  }

  if (pack) { $('#packValue').textContent = PACKS[pack]; $('#packChip').hidden = false; }
  $('#packRemove').addEventListener('click', () => { pack = ''; $('#packChip').hidden = true; });

  const CAMPOS = { cnombre: 'nombre', negocio: 'negocio', ciudad: 'ciudad', cemail: 'email', ctel: 'telefono', detalle: '' };
  const val = id => $('#' + id).value.trim();
  try { const g = JSON.parse(sessionStorage.getItem(KEY)) || {}; Object.keys(CAMPOS).forEach(id => { if (g[id]) $('#' + id).value = g[id]; }); } catch (e) { /* nada guardado */ }

  function error(k, msg) {
    $('#err-' + k).textContent = msg || '';
    const id = k === 'privacidad' ? 'priv' : Object.keys(CAMPOS).find(i => CAMPOS[i] === k);
    if (id) { if (msg) $('#' + id).setAttribute('aria-invalid', 'true'); else $('#' + id).removeAttribute('aria-invalid'); }
    return id;
  }
  form.addEventListener('input', e => {
    paso(2);
    if (e.target.id === 'priv') return error('privacidad');
    if (CAMPOS[e.target.id]) error(CAMPOS[e.target.id]);
    try { sessionStorage.setItem(KEY, JSON.stringify(Object.fromEntries(Object.keys(CAMPOS).map(id => [id, $('#' + id).value])))); } catch (err) { /* lleno o bloqueado */ }
  });

  function revisar() {
    const e = {};
    if (val('cnombre').length < 2) e.nombre = 'Escribe tu nombre.';
    if (!val('negocio')) e.negocio = 'Escribe el nombre de tu negocio.';
    if (val('ciudad').length < 2) e.ciudad = 'Escribe tu ciudad o pueblo.';
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(val('cemail'))) e.email = 'Revisa el correo: ahí te llega el boceto.';
    if (val('ctel') && !/^[+\d][\d\s().-]{5,}$/.test(val('ctel'))) e.telefono = 'Revisa el número o déjalo vacío.';
    if (!$('#priv').checked) e.privacidad = 'Marca la casilla para que pueda contestarte.';
    return e;
  }
  function pintar(e) {
    ['nombre', 'negocio', 'ciudad', 'email', 'telefono', 'privacidad'].forEach(k => error(k, e[k]));
    const primero = form.querySelector('[aria-invalid=true]');
    if (primero) primero.focus();
  }

  let enviando = false;
  form.addEventListener('submit', async ev => {
    ev.preventDefault();
    if (enviando) return;
    error('general');
    const e = revisar(); pintar(e);
    if (Object.keys(e).length) return;
    enviando = true; btn.disabled = true; texto.textContent = 'Enviando…';
    const FALLO = 'No se ha podido enviar. Tus datos siguen aquí: inténtalo otra vez o escríbeme por WhatsApp al 640 701 607.';
    const corte = new AbortController(), t = setTimeout(() => corte.abort(), 45000);
    try {
      const r = await fetch(BASE + '/api/briefs', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: corte.signal,
        body: JSON.stringify({
          brief: { corto: true, nombre: val('negocio'), ciudad: val('ciudad'), detalle: val('detalle'), secciones: [] },
          contacto: { nombre: val('cnombre'), email: val('cemail'), telefono: val('ctel') },
          privacidad: true, web: form.elements.web.value, origen, pack: pack || undefined
        })
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { if (j.errors) pintar(j.errors); else error('general', j.error || FALLO); return; }
      $('#doneEmail').textContent = val('cemail');
      form.hidden = true; $('#done').hidden = false;
      try { sessionStorage.removeItem(KEY); } catch (err) { /* nada */ }
      window.scrollTo(0, 0);
      $('#done .q').focus({ preventScroll: true });
    } catch (err) { error('general', FALLO); } finally {
      clearTimeout(t); enviando = false; btn.disabled = false; texto.textContent = 'Pedir mi boceto gratis';
    }
  });
  paso(1);
})();
