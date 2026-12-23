#!/usr/bin/env node
/**
 * ActuaYa — Pre-renderizador Estático (SSG) para Rutas Públicas B2B
 * -----------------------------------------------------------------
 * Se ejecuta automáticamente después de `ng build` (`npm run build`).
 * Lee directamente `src/app/features/home/data/landing-content.data.ts`,
 * inyecta el HTML semántico completo y las etiquetas SEO / Open Graph /
 * Twitter Cards específicas en:
 *   - dist/browser/index.html (Portada `/`)
 *   - dist/browser/sectores/<slug>/index.html (6 nichos + alias cortos)
 *   - dist/browser/resumen-ejecutivo/index.html y /resumen-ejecutivo/<slug>/index.html
 *
 * También sincroniza el hash SHA-1 de `/index.html` dentro de `ngsw.json`
 * para mantener compatibilidad total con el Service Worker de Angular.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST_BROWSER = path.join(ROOT, 'dist', 'browser');
const DATA_TS_PATH = path.join(
  ROOT,
  'src',
  'app',
  'features',
  'home',
  'data',
  'landing-content.data.ts'
);

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function loadLandingData() {
  const tsSource = fs.readFileSync(DATA_TS_PATH, 'utf8');
  const transpiled = ts.transpileModule(tsSource, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  });

  const exportsObj = {};
  const moduleObj = { exports: exportsObj };
  const sandbox = {
    module: moduleObj,
    exports: exportsObj,
    encodeURIComponent,
  };
  vm.runInNewContext(transpiled.outputText, sandbox, { filename: 'landing-content.data.js' });
  return moduleObj.exports;
}

const SSG_BASE_STYLES = `
<style id="actuaya-ssg-styles">
  .is-internal-route .ssg-public-shell { display: none !important; }
  .ssg-public-shell {
    min-height: 100vh;
    background: #F4F6FB;
    color: #0F172A;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    line-height: 1.55;
  }
  .ssg-wrap { max-width: 1140px; margin: 0 auto; padding: 0 24px; box-sizing: border-box; }
  .ssg-header {
    background: #FFFFFF;
    border-bottom: 1px solid rgba(14, 29, 86, 0.09);
    padding: 16px 0;
  }
  .ssg-header-row {
    display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;
  }
  .ssg-brand { height: 34px; width: auto; }
  .ssg-nav { display: flex; gap: 16px; flex-wrap: wrap; align-items: center; }
  .ssg-nav a { color: #0E1D56; text-decoration: none; font-size: 14px; font-weight: 600; }
  .ssg-cta {
    display: inline-block; background: #F4790F; color: #FFFFFF !important;
    padding: 9px 18px; border-radius: 999px; font-weight: 700; text-decoration: none; font-size: 14px;
  }
  .ssg-hero { padding: 48px 0 36px; }
  .ssg-kicker {
    display: inline-block; padding: 5px 12px; border-radius: 999px;
    background: #FFFFFF; border: 1px solid rgba(14,29,86,0.12);
    color: #1A318C; font-size: 12px; font-weight: 700; margin-bottom: 14px;
  }
  .ssg-hero h1 {
    font-size: clamp(28px, 4vw, 44px); line-height: 1.1; color: #0E1D56;
    margin: 0 0 14px; max-width: 780px; font-weight: 800;
  }
  .ssg-lead { font-size: 17px; color: #475569; max-width: 680px; margin: 0 0 24px; }
  .ssg-section { padding: 36px 0; border-top: 1px solid rgba(14, 29, 86, 0.08); }
  .ssg-section h2 { font-size: 24px; color: #0E1D56; margin: 0 0 12px; }
  .ssg-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px;
  }
  .ssg-card {
    background: #FFFFFF; border: 1px solid rgba(14, 29, 86, 0.1);
    border-radius: 14px; padding: 18px;
  }
  .ssg-card h3 { margin: 0 0 6px; font-size: 17px; color: #0E1D56; }
  .ssg-card p { margin: 0; font-size: 14px; color: #475569; }
  .ssg-card a { display: inline-block; margin-top: 10px; color: #1A318C; font-weight: 700; font-size: 14px; }
  .ssg-footer {
    background: #081136; color: #CBD5E1; padding: 28px 0; margin-top: 32px; font-size: 14px;
  }
</style>`;

function renderHomeBody(data) {
  const {
    HERO_CONTENT,
    HEADER_NAV,
    SECTORS_DATA,
    BEFORE_AFTER_HEADER,
    BEFORE_AFTER_DATA,
    ARCHITECTURE_HEADER,
    ARCHITECTURE_LAYERS,
    DESKTOP_MOBILE_TOUR_HEADER,
    DESKTOP_MOBILE_PHASES,
    IMPLEMENTATION_HEADER,
    IMPLEMENTATION_STEPS,
    FIT_FILTER_DATA,
    IMPACT_SCENARIOS,
    FAQ_DATA,
    CLOSING_CONTENT,
    CONTACT_CONFIG,
    buildWhatsAppUrl,
  } = data;

  const waUrl = buildWhatsAppUrl(CONTACT_CONFIG.defaultDemoMessage);

  return `${SSG_BASE_STYLES}
<div class="ssg-public-shell">
  <header class="ssg-header">
    <div class="ssg-wrap ssg-header-row">
      <a href="/"><img class="ssg-brand" src="/assets/icons/logo-full.png" alt="ActuaYa" /></a>
      <nav class="ssg-nav" aria-label="Navegación principal">
        ${HEADER_NAV.links
          .map((l) => `<a href="#${escapeHtml(l.fragment)}">${escapeHtml(l.label)}</a>`)
          .join('')}
        <a href="${escapeHtml(HEADER_NAV.clientAccessRoute)}">${escapeHtml(HEADER_NAV.clientAccessLabel)}</a>
        <a class="ssg-cta" href="#contacto">${escapeHtml(HEADER_NAV.primaryCtaLabel)}</a>
      </nav>
    </div>
  </header>

  <main class="ssg-wrap">
    <section class="ssg-hero">
      <span class="ssg-kicker">${escapeHtml(HERO_CONTENT.badge)}</span>
      <h1>${escapeHtml(HERO_CONTENT.title)}</h1>
      <p class="ssg-lead">${escapeHtml(HERO_CONTENT.subtitle)}</p>
      <p>
        <a class="ssg-cta" href="${escapeHtml(waUrl)}">${escapeHtml(HERO_CONTENT.ctaPrimary)}</a>
        &nbsp;&nbsp;
        <a href="/resumen-ejecutivo">${escapeHtml(HERO_CONTENT.executiveSummaryLinkLabel)}</a>
      </p>
    </section>

    <section class="ssg-section" id="sectores">
      <h2>Soluciones Operativas por Sector Empresarial</h2>
      <div class="ssg-grid">
        ${SECTORS_DATA.map(
          (sec) => `
          <article class="ssg-card">
            <h3>${escapeHtml(sec.name)} (${escapeHtml(sec.statusLabel)})</h3>
            <p>${escapeHtml(sec.headline)}</p>
            <p><strong>Escritorio:</strong> ${escapeHtml(sec.desktopControlSummary)}</p>
            <p><strong>Móvil:</strong> ${escapeHtml(sec.mobileReportSummary)}</p>
            <a href="/sectores/${escapeHtml(sec.slug)}">Ver solución para ${escapeHtml(sec.shortName)} →</a>
          </article>`
        ).join('')}
      </div>
    </section>

    <section class="ssg-section" id="antes-despues">
      <h2>${escapeHtml(BEFORE_AFTER_HEADER.title)}</h2>
      <div class="ssg-grid">
        ${BEFORE_AFTER_DATA.map(
          (row) => `
          <article class="ssg-card">
            <h3>${escapeHtml(row.area)}</h3>
            <p><strong>Hoy (Fragmentado):</strong> ${escapeHtml(row.traditional)}</p>
            <p><strong>Con ActuaYa:</strong> ${escapeHtml(row.actuaya)}</p>
          </article>`
        ).join('')}
      </div>
    </section>

    <section class="ssg-section" id="arquitectura">
      <h2>${escapeHtml(ARCHITECTURE_HEADER.title)}</h2>
      <div class="ssg-grid">
        ${ARCHITECTURE_LAYERS.map(
          (layer) => `
          <article class="ssg-card">
            <h3>${escapeHtml(layer.layerNumber)} — ${escapeHtml(layer.title)}</h3>
            <p>${escapeHtml(layer.description)}</p>
          </article>`
        ).join('')}
      </div>
    </section>

    <section class="ssg-section" id="como-funciona">
      <h2>${escapeHtml(DESKTOP_MOBILE_TOUR_HEADER.title)}</h2>
      <div class="ssg-grid">
        ${DESKTOP_MOBILE_PHASES.map(
          (ph) => `
          <article class="ssg-card">
            <h3>${escapeHtml(ph.stepNumber)}. ${escapeHtml(ph.title)}</h3>
            <p>${escapeHtml(ph.summary)}</p>
          </article>`
        ).join('')}
      </div>
    </section>

    <section class="ssg-section" id="implementacion">
      <h2>${escapeHtml(IMPLEMENTATION_HEADER.title)}</h2>
      <div class="ssg-grid">
        ${IMPLEMENTATION_STEPS.map(
          (st) => `
          <article class="ssg-card">
            <h3>${escapeHtml(st.number)}. ${escapeHtml(st.title)}</h3>
            <p>${escapeHtml(st.description)}</p>
          </article>`
        ).join('')}
      </div>
    </section>

    <section class="ssg-section" id="para-quien">
      <div class="ssg-grid">
        <article class="ssg-card">
          <h3>${escapeHtml(FIT_FILTER_DATA.yesTitle)}</h3>
          <ul>${FIT_FILTER_DATA.yesPoints.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
        </article>
        <article class="ssg-card">
          <h3>${escapeHtml(FIT_FILTER_DATA.noTitle)}</h3>
          <ul>${FIT_FILTER_DATA.noPoints.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
        </article>
      </div>
    </section>

    <section class="ssg-section" id="impacto">
      <h2>Escenarios de Transformación Operativa</h2>
      <div class="ssg-grid">
        ${IMPACT_SCENARIOS.map(
          (sc) => `
          <article class="ssg-card">
            <h3>${escapeHtml(sc.sectorContext)}</h3>
            <p><strong>Reto:</strong> ${escapeHtml(sc.challenge)}</p>
            <p><strong>Solución:</strong> ${escapeHtml(sc.solution)}</p>
            <p><strong>Resultado:</strong> ${escapeHtml(sc.expectedOutcome)}</p>
          </article>`
        ).join('')}
      </div>
    </section>

    <section class="ssg-section" id="faq">
      <h2>Preguntas Frecuentes B2B</h2>
      <div class="ssg-grid">
        ${FAQ_DATA.map(
          (faq) => `
          <article class="ssg-card">
            <h3>${escapeHtml(faq.question)}</h3>
            <p>${escapeHtml(faq.answer)}</p>
          </article>`
        ).join('')}
      </div>
    </section>

    <section class="ssg-section" id="contacto">
      <h2>${escapeHtml(CLOSING_CONTENT.title)}</h2>
      <p>${escapeHtml(CLOSING_CONTENT.subtitle)}</p>
      <p><a class="ssg-cta" href="${escapeHtml(waUrl)}">Agendar demostración por WhatsApp (${escapeHtml(CONTACT_CONFIG.whatsappDisplay)})</a></p>
    </section>
  </main>

  <footer class="ssg-footer">
    <div class="ssg-wrap">
      ActuaYa · ${escapeHtml(CONTACT_CONFIG.location)} · ${escapeHtml(CONTACT_CONFIG.email)} · ${escapeHtml(CONTACT_CONFIG.whatsappDisplay)}
    </div>
  </footer>
</div>`;
}

function renderSectorBody(sec, data) {
  const { CONTACT_CONFIG, HEADER_NAV, buildWhatsAppUrl } = data;
  const waUrl = buildWhatsAppUrl(sec.whatsappMessage);

  return `${SSG_BASE_STYLES}
<div class="ssg-public-shell">
  <header class="ssg-header">
    <div class="ssg-wrap ssg-header-row">
      <a href="/"><img class="ssg-brand" src="/assets/icons/logo-full.png" alt="ActuaYa" /></a>
      <nav class="ssg-nav" aria-label="Navegación del sector">
        <a href="/#sectores">Todos los sectores</a>
        <a href="/resumen-ejecutivo/${escapeHtml(sec.slug)}">Resumen ejecutivo (1 pág.)</a>
        <a href="${escapeHtml(HEADER_NAV.clientAccessRoute)}">${escapeHtml(HEADER_NAV.clientAccessLabel)}</a>
        <a class="ssg-cta" href="${escapeHtml(waUrl)}">Solicitar demo</a>
      </nav>
    </div>
  </header>

  <main class="ssg-wrap">
    <section class="ssg-hero">
      <span class="ssg-kicker">${escapeHtml(sec.statusLabel)} · Módulo Sectorial B2B</span>
      <h1>${escapeHtml(sec.name)}</h1>
      <p class="ssg-lead">${escapeHtml(sec.headline)} ${escapeHtml(sec.subheadline)}</p>
      <p><strong>Dirigido a:</strong> ${escapeHtml(sec.focus)}</p>
      <p><a class="ssg-cta" href="${escapeHtml(waUrl)}">Agendar demo para ${escapeHtml(sec.shortName)}</a></p>
    </section>

    <section class="ssg-section">
      <h2>Problemas concretos que resuelve</h2>
      <p>${escapeHtml(sec.operationalProblem)}</p>
      <div class="ssg-grid">
        ${sec.solvedProblems
          .map(
            (prob) => `
          <article class="ssg-card">
            <h3>${escapeHtml(prob.title)}</h3>
            <p>${escapeHtml(prob.detail)}</p>
          </article>`
          )
          .join('')}
      </div>
    </section>

    <section class="ssg-section">
      <h2>Flujo sincronizado Escritorio + Móvil en ${escapeHtml(sec.shortName)}</h2>
      <div class="ssg-grid">
        ${sec.desktopMobileFlow
          .map(
            (step) => `
          <article class="ssg-card">
            <h3>${escapeHtml(step.phase)}: ${escapeHtml(step.title)}</h3>
            <p>${escapeHtml(step.detail)}</p>
          </article>`
          )
          .join('')}
      </div>
    </section>

    <section class="ssg-section">
      <h2>Módulos administrativos conectados</h2>
      <div class="ssg-grid">
        ${sec.suiteConnections
          .map(
            (conn) => `
          <article class="ssg-card">
            <h3>${escapeHtml(conn.moduleName)}</h3>
            <p>${escapeHtml(conn.benefit)}</p>
          </article>`
          )
          .join('')}
      </div>
    </section>
  </main>

  <footer class="ssg-footer">
    <div class="ssg-wrap">
      ActuaYa · ${escapeHtml(sec.name)} · ${escapeHtml(CONTACT_CONFIG.email)} · ${escapeHtml(CONTACT_CONFIG.whatsappDisplay)}
    </div>
  </footer>
</div>`;
}

function renderExecutiveSummaryBody(sec, data) {
  const { ARCHITECTURE_LAYERS, IMPLEMENTATION_STEPS, EXECUTIVE_SUMMARY_META, CONTACT_CONFIG } = data;
  const heading = sec
    ? `Resumen Ejecutivo B2B — ${sec.name}`
    : 'Resumen Ejecutivo B2B — Plataforma Operativa ActuaYa';
  const overview = sec ? `${sec.headline} ${sec.subheadline}` : EXECUTIVE_SUMMARY_META.overview;

  return `${SSG_BASE_STYLES}
<div class="ssg-public-shell">
  <main class="ssg-wrap" style="padding-top:32px;padding-bottom:32px;">
    <span class="ssg-kicker">${escapeHtml(EXECUTIVE_SUMMARY_META.documentLabel)}</span>
    <h1>${escapeHtml(heading)}</h1>
    <p class="ssg-lead">${escapeHtml(overview)}</p>
    <div class="ssg-grid">
      ${ARCHITECTURE_LAYERS.map(
        (l) => `
        <article class="ssg-card">
          <h3>${escapeHtml(l.layerNumber)} — ${escapeHtml(l.title)}</h3>
          <p>${escapeHtml(l.description)}</p>
        </article>`
      ).join('')}
    </div>
    <section class="ssg-section">
      <h2>Implementación acompañada en 4 pasos</h2>
      <ol>
        ${IMPLEMENTATION_STEPS.map(
          (st) => `<li><strong>${escapeHtml(st.title)}:</strong> ${escapeHtml(st.description)}</li>`
        ).join('')}
      </ol>
      <p>Contacto comercial: ${escapeHtml(CONTACT_CONFIG.whatsappDisplay)} · ${escapeHtml(CONTACT_CONFIG.email)}</p>
    </section>
  </main>
</div>`;
}

function injectSeoAndBody(templateHtml, seo, bodyHtml) {
  let html = templateHtml;

  const replaceTag = (regex, replacement) => {
    html = html.replace(regex, replacement);
  };

  replaceTag(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(seo.title)}</title>`);
  replaceTag(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`
  );
  replaceTag(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" />`
  );
  replaceTag(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(seo.ogUrl || seo.canonicalUrl)}" />`
  );
  replaceTag(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(seo.ogTitle || seo.title)}" />`
  );
  replaceTag(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(seo.ogDescription || seo.description)}" />`
  );
  replaceTag(
    /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtml(seo.ogImage)}" />`
  );
  replaceTag(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(seo.ogTitle || seo.title)}" />`
  );
  replaceTag(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(seo.ogDescription || seo.description)}" />`
  );
  replaceTag(
    /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtml(seo.ogImage)}" />`
  );

  // Actualizar JSON-LD por ruta
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: seo.schemaName || 'ActuaYa',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, iOS, Android',
    url: seo.canonicalUrl,
    description: seo.description,
    areaServed: 'CO',
  };
  replaceTag(
    /<script type="application\/ld\+json" id="actuaya-jsonld">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json" id="actuaya-jsonld">${JSON.stringify(jsonLd)}</script>`
  );

  // Inyectar HTML pre-renderizado dentro de <um-root>...</um-root>
  replaceTag(/<um-root>[\s\S]*?<\/um-root>/i, `<um-root>${bodyHtml}</um-root>`);

  return html;
}

function writeRouteHtml(relativeRoute, html) {
  const targetDir = relativeRoute
    ? path.join(DIST_BROWSER, ...relativeRoute.split('/').filter(Boolean))
    : DIST_BROWSER;
  fs.mkdirSync(targetDir, { recursive: true });
  const filePath = path.join(targetDir, 'index.html');
  fs.writeFileSync(filePath, html, 'utf8');
  return filePath;
}

function updateNgswIndexHash(indexFilePath) {
  const ngswPath = path.join(DIST_BROWSER, 'ngsw.json');
  if (!fs.existsSync(ngswPath)) return;

  const indexBuffer = fs.readFileSync(indexFilePath);
  const sha1 = crypto.createHash('sha1').update(indexBuffer).digest('hex');
  const ngsw = JSON.parse(fs.readFileSync(ngswPath, 'utf8'));
  if (ngsw.hashTable && ngsw.hashTable['/index.html']) {
    ngsw.hashTable['/index.html'] = sha1;
    fs.writeFileSync(ngswPath, JSON.stringify(ngsw, null, 2), 'utf8');
    console.log(`[SSG] Hash SHA-1 de /index.html sincronizado en ngsw.json (${sha1.slice(0, 10)}...)`);
  }
}

function main() {
  const baseIndexPath = path.join(DIST_BROWSER, 'index.html');
  if (!fs.existsSync(baseIndexPath)) {
    console.error(`[SSG] No se encontró ${baseIndexPath}. Ejecuta ng build primero.`);
    process.exit(1);
  }

  const templateHtml = fs.readFileSync(baseIndexPath, 'utf8');
  const data = loadLandingData();
  const { CONTACT_CONFIG, HOME_SEO, SECTORS_DATA, EXECUTIVE_SUMMARY_META } = data;
  const generatedFiles = [];

  // 1. Portada `/`
  const homeHtml = injectSeoAndBody(
    templateHtml,
    {
      title: HOME_SEO.title,
      description: HOME_SEO.description,
      ogTitle: HOME_SEO.ogTitle,
      ogDescription: HOME_SEO.ogDescription,
      canonicalUrl: `${CONTACT_CONFIG.domain}/`,
      ogUrl: `${CONTACT_CONFIG.domain}/`,
      ogImage: CONTACT_CONFIG.ogImage,
    },
    renderHomeBody(data)
  );
  const rootWritten = writeRouteHtml('', homeHtml);
  generatedFiles.push('/');
  updateNgswIndexHash(rootWritten);

  // 2. Cada ruta `/sectores/:slug` + alias comerciales cortos
  for (const sec of SECTORS_DATA) {
    const canonicalUrl = `${CONTACT_CONFIG.domain}/sectores/${sec.slug}`;
    const body = renderSectorBody(sec, data);
    const allSlugs = [sec.slug, ...(sec.aliases || [])];

    for (const routeSlug of allSlugs) {
      const sectorHtml = injectSeoAndBody(
        templateHtml,
        {
          title: sec.seoTitle,
          description: sec.seoDescription,
          ogTitle: `${sec.shortName} — Planifica en el escritorio, ejecuta en el móvil | ActuaYa`,
          ogDescription: sec.seoDescription,
          canonicalUrl,
          ogUrl: `${CONTACT_CONFIG.domain}/sectores/${routeSlug}`,
          ogImage: CONTACT_CONFIG.ogImage,
          schemaName: `ActuaYa — ${sec.name}`,
        },
        body
      );
      writeRouteHtml(`sectores/${routeSlug}`, sectorHtml);
      generatedFiles.push(`/sectores/${routeSlug}`);
    }
  }

  // 3. Ficha ejecutiva `/resumen-ejecutivo` y `/resumen-ejecutivo/:slug`
  const execGeneralHtml = injectSeoAndBody(
    templateHtml,
    {
      title: 'Resumen Ejecutivo B2B (1 Página) | ActuaYa',
      description: EXECUTIVE_SUMMARY_META.overview,
      ogTitle: 'Resumen Ejecutivo B2B — ActuaYa (1 Página)',
      ogDescription: EXECUTIVE_SUMMARY_META.overview,
      canonicalUrl: `${CONTACT_CONFIG.domain}/resumen-ejecutivo`,
      ogImage: CONTACT_CONFIG.ogImage,
    },
    renderExecutiveSummaryBody(null, data)
  );
  writeRouteHtml('resumen-ejecutivo', execGeneralHtml);
  generatedFiles.push('/resumen-ejecutivo');

  for (const sec of SECTORS_DATA) {
    const execSectorHtml = injectSeoAndBody(
      templateHtml,
      {
        title: `Resumen Ejecutivo: ${sec.shortName} | ActuaYa B2B`,
        description: sec.seoDescription,
        ogTitle: `Resumen Ejecutivo B2B: ${sec.shortName} | ActuaYa`,
        ogDescription: sec.seoDescription,
        canonicalUrl: `${CONTACT_CONFIG.domain}/resumen-ejecutivo/${sec.slug}`,
        ogImage: CONTACT_CONFIG.ogImage,
      },
      renderExecutiveSummaryBody(sec, data)
    );
    writeRouteHtml(`resumen-ejecutivo/${sec.slug}`, execSectorHtml);
    generatedFiles.push(`/resumen-ejecutivo/${sec.slug}`);
  }

  console.log(`[SSG] Pre-renderizadas ${generatedFiles.length} rutas públicas con éxito.`);
}

main();
