const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function test() {
  const browser = await chromium.launch({ headless: false });
  const resultsDir = '/opt/cursor/artifacts';
  
  if (!fs.existsSync(resultsDir)) {
    fs.mkdirSync(resultsDir, { recursive: true });
  }

  const results = {
    iconSizes: {},
    trustStripMeasurements: {}
  };

  // Test 1: Verificar tamaños de iconos SVG en múltiples páginas
  const pagesToTest = [
    { url: 'http://localhost:3000/', name: 'home' },
    { url: 'http://localhost:3000/trabajos', name: 'trabajos' },
    { url: 'http://localhost:3000/diseno-web-malaga', name: 'diseno-web-malaga' },
    { url: 'http://localhost:3000/boceto', name: 'boceto' },
    { url: 'http://localhost:3000/blog', name: 'blog' },
  ];

  for (const pageInfo of pagesToTest) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    
    try {
      await page.goto(pageInfo.url, { waitUntil: 'networkidle', timeout: 10000 });
      await page.waitForTimeout(500);

      // Verificar todos los svg.icon o .icon svg
      const iconSizes = await page.evaluate(() => {
        const icons = document.querySelectorAll('.icon svg, svg.icon');
        const sizes = [];
        icons.forEach((icon, i) => {
          const rect = icon.getBoundingClientRect();
          sizes.push({
            index: i,
            width: Math.round(rect.width),
            height: Math.round(rect.height),
            tag: icon.tagName
          });
        });
        return sizes;
      });

      results.iconSizes[pageInfo.name] = {
        '1440': iconSizes,
        maxWidth: Math.max(...iconSizes.map(s => s.width)),
        maxHeight: Math.max(...iconSizes.map(s => s.height))
      };

      console.log(`${pageInfo.name} @ 1440: ${iconSizes.length} iconos, max ${results.iconSizes[pageInfo.name].maxWidth}x${results.iconSizes[pageInfo.name].maxHeight}px`);

    } catch (e) {
      console.error(`Error en ${pageInfo.name}:`, e.message);
    }
    
    await context.close();
  }

  // Test 2: Verificar en móvil 390
  const contextMobile = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const pageMobile = await contextMobile.newPage();
  
  try {
    await pageMobile.goto('http://localhost:3000/', { waitUntil: 'networkidle', timeout: 10000 });
    await pageMobile.waitForTimeout(500);

    const iconSizesMobile = await pageMobile.evaluate(() => {
      const icons = document.querySelectorAll('.icon svg, svg.icon');
      const sizes = [];
      icons.forEach((icon, i) => {
        const rect = icon.getBoundingClientRect();
        sizes.push({ index: i, width: Math.round(rect.width), height: Math.round(rect.height) });
      });
      return sizes;
    });

    results.iconSizes['home']['390'] = iconSizesMobile;
    console.log(`home @ 390: ${iconSizesMobile.length} iconos, max ${Math.max(...iconSizesMobile.map(s => s.width))}x${Math.max(...iconSizesMobile.map(s => s.height))}px`);

  } catch (e) {
    console.error('Error móvil:', e.message);
  }
  
  await contextMobile.close();

  // Test 3: Mediciones de trust strip y capturas
  const viewports = [
    { width: 1440, height: 900, name: '1440x900' },
    { width: 761, height: 1024, name: '761x1024' },
    { width: 390, height: 844, name: '390x844' }
  ];

  for (const vp of viewports) {
    const context = await browser.newContext({ viewport: vp });
    const page = await context.newPage();
    
    try {
      await page.goto('http://localhost:3000/', { waitUntil: 'networkidle', timeout: 10000 });
      await page.waitForTimeout(1000);

      // Scroll a 0
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(300);

      const measurements = await page.evaluate(() => {
        const trustStrip = document.querySelector('.trust-strip');
        const h1 = document.querySelector('.hero-title, h1');
        const heroSub = document.querySelector('.hero-sub');
        const heroActions = document.querySelector('.hero-actions');
        const header = document.querySelector('.nav, header');

        const getRect = (el) => {
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return {
            top: Math.round(r.top),
            bottom: Math.round(r.bottom),
            left: Math.round(r.left),
            right: Math.round(r.right),
            width: Math.round(r.width),
            height: Math.round(r.height)
          };
        };

        const viewportHeight = window.innerHeight;
        const viewportWidth = window.innerWidth;
        
        const trustRect = getRect(trustStrip);
        const isInViewport = trustRect && trustRect.top >= 0 && trustRect.bottom <= viewportHeight;
        
        // Verificar si se cruza con otros elementos
        const overlaps = {
          withH1: false,
          withHeroSub: false,
          withHeroActions: false,
          withHeader: false
        };

        if (trustRect) {
          const checkOverlap = (r1, r2) => {
            if (!r1 || !r2) return false;
            return !(r1.right < r2.left || r1.left > r2.right || r1.bottom < r2.top || r1.top > r2.bottom);
          };

          overlaps.withH1 = checkOverlap(trustRect, getRect(h1));
          overlaps.withHeroSub = checkOverlap(trustRect, getRect(heroSub));
          overlaps.withHeroActions = checkOverlap(trustRect, getRect(heroActions));
          overlaps.withHeader = checkOverlap(trustRect, getRect(header));
        }

        return {
          viewport: { width: viewportWidth, height: viewportHeight },
          trustStrip: trustRect,
          h1: getRect(h1),
          heroSub: getRect(heroSub),
          heroActions: getRect(heroActions),
          header: getRect(header),
          isInViewport,
          overlaps
        };
      });

      results.trustStripMeasurements[vp.name] = measurements;

      console.log(`\n${vp.name} @ scroll 0:`);
      console.log(`  Trust strip: top=${measurements.trustStrip?.top}, bottom=${measurements.trustStrip?.bottom}`);
      console.log(`  En viewport: ${measurements.isInViewport ? '✅ SÍ' : '❌ NO'}`);
      console.log(`  Overlaps: H1=${measurements.overlaps.withH1 ? '❌' : '✅'}, Sub=${measurements.overlaps.withHeroSub ? '❌' : '✅'}, Buttons=${measurements.overlaps.withHeroActions ? '❌' : '✅'}, Header=${measurements.overlaps.withHeader ? '❌' : '✅'}`);

      // Captura
      await page.screenshot({ path: path.join(resultsDir, `trust-strip-${vp.name}.png`), fullPage: false });

    } catch (e) {
      console.error(`Error en ${vp.name}:`, e.message);
    }
    
    await context.close();
  }

  await browser.close();

  // Guardar resultados
  fs.writeFileSync(
    path.join(resultsDir, 'measurements.json'),
    JSON.stringify(results, null, 2)
  );

  console.log('\n✅ Test completado');
  console.log(`Resultados guardados en ${resultsDir}/measurements.json`);
  
  // Resumen final
  console.log('\n=== RESUMEN ===');
  for (const [page, data] of Object.entries(results.iconSizes)) {
    if (data.maxWidth > 24 || data.maxHeight > 24) {
      console.log(`❌ ${page}: iconos demasiado grandes (${data.maxWidth}x${data.maxHeight}px)`);
    } else {
      console.log(`✅ ${page}: iconos OK (max ${data.maxWidth}x${data.maxHeight}px)`);
    }
  }

  process.exit(0);
}

test().catch(e => {
  console.error('Error fatal:', e);
  process.exit(1);
});
