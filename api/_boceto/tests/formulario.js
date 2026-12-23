'use strict';
// Prueba del formulario corto con navegador: escribir con el teclado del móvil abierto, errores, envío, correos y panel.
//   node api/_boceto/tests/formulario.js        (CHROME=/ruta/a/chrome si no está el de Playwright)
const os = require('os'), fs = require('fs'), path = require('path'), assert = require('assert');
const DATA = fs.mkdtempSync(path.join(os.tmpdir(), 'boceto-'));
Object.assign(process.env, { BASE_PATH: '/boceto', BASE_URL: 'http://localhost:3199/boceto', DATA_DIR: DATA, ADMIN_PASSWORD: 'solo-para-pruebas', ACUSE_CLIENTE: 'true', PLAZO: 'en menos de 48 h', BRIEF_EMAIL: 'aviso@example.com' });
['SMTP_HOST', 'RESEND_API_KEY', 'BLOB_READ_WRITE_TOKEN', 'BLOB_STORE_ID'].forEach(k => delete process.env[k]);
const app = require('../src/server');
const { chromium, devices } = require('playwright');
const URL_ = 'http://localhost:3199/boceto', SHOTS = process.env.SHOTS;

(async () => {
  const srv = app.listen(3199);
  const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] });
  try {
    for (const [n, o] of [['iphone', devices['iPhone 13']], ['pequeno', { ...devices['iPhone SE'], viewport: { width: 320, height: 568 } }], ['pc', { viewport: { width: 1366, height: 768 } }]]) {
      const c = await b.newContext(o), p = await c.newPage(), errs = [];
      p.on('pageerror', e => errs.push(e.message));
      // Teclado simulado: encoge visualViewport y avisa en cada desplazamiento, como Safari
      await p.addInitScript(() => {
        let kb = 0; const vv = window.visualViewport, g = Object.getOwnPropertyDescriptor(VisualViewport.prototype, 'height').get;
        Object.defineProperty(vv, 'height', { get: () => g.call(vv) - kb });
        window.__kb = x => { kb = x; vv.dispatchEvent(new Event('resize')); };
        addEventListener('scroll', () => kb && vv.dispatchEvent(new Event('scroll')));
      });
      await p.goto(URL_ + '?o=bio&pack=negocio'); await p.waitForTimeout(400);
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), n + ': se sale por los lados');
      if (SHOTS) await p.screenshot({ path: `${SHOTS}/${n}.png` });
      const pulsa = s => (o.hasTouch ? p.tap(s) : p.click(s));
      await pulsa('#send');
      assert.equal(await p.locator('[aria-invalid=true]').count(), 5);
      if (SHOTS) await p.screenshot({ path: `${SHOTS}/${n}-errores.png`, fullPage: true });
      await pulsa('#cnombre');
      if (o.hasTouch) {
        await p.evaluate(() => window.__kb(260)); await p.waitForTimeout(400);
        const m = await p.evaluate(async () => { const y = scrollY; scrollBy(0, 120); await new Promise(r => setTimeout(r, 400)); return scrollY - y; });
        assert(m > 100, n + ': la página no deja desplazarse con el teclado abierto');
      }
      for (const [id, v] of [['cnombre', 'Lola Pérez'], ['negocio', 'Casa Lola'], ['ciudad', 'Málaga'], ['cemail', 'lola@example.com'], ['ctel', '600 000 000'], ['detalle', 'Restaurante, @casalola']]) {
        await pulsa('#' + id); await p.keyboard.type(v); assert.equal(await p.inputValue('#' + id), v);
      }
      await pulsa('#priv'); assert(await p.isChecked('#priv'));
      if (n === 'iphone') { // sin conexión no se pierde nada
        await c.setOffline(true); await pulsa('#send');
        await p.waitForFunction(() => document.querySelector('#err-general').textContent);
        assert.equal(await p.inputValue('#negocio'), 'Casa Lola'); await c.setOffline(false);
      }
      await pulsa('#send'); await p.waitForSelector('#done:not([hidden])');
      assert.equal(await p.textContent('#doneEmail'), 'lola@example.com');
      if (SHOTS) await p.screenshot({ path: `${SHOTS}/${n}-ok.png` });
      assert.deepEqual(errs, []); await c.close();
    }
    const c = await b.newContext({ httpCredentials: { username: 'x', password: 'solo-para-pruebas' } }), p = await c.newPage();
    const mails = await (await c.request.get(URL_ + '/bandeja')).text();
    assert.equal((mails.match(/Nuevo brief: Casa Lola · Boceto web · Málaga/g) || []).length, 3);
    assert.equal((mails.match(/Tengo tu encargo para Casa Lola/g) || []).length, 3);
    const lista = await (await c.request.get(URL_ + '/admin/export.json')).json(), todos = Array.isArray(lista) ? lista : lista.briefs;
    assert.equal(todos.length, 3); assert.equal(todos[0].pack, 'negocio'); assert.equal(todos[0].origen, 'bio');
    await p.goto(URL_ + '/admin/briefs/' + todos[0].id);
    const t = await p.textContent('body'); assert(/Sin elegir/.test(t) && !/#0F4C5C/i.test(t) && /@casalola/.test(t));
    console.log('Todo bien: móvil, pantalla pequeña, escritorio, envío, 2 correos y panel.');
  } finally { await b.close(); srv.close(); fs.rmSync(DATA, { recursive: true, force: true }); }
})().then(() => process.exit(0), e => { console.error(e); process.exit(1); });
