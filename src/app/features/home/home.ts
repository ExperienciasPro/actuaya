import {
  Component,
  signal,
  computed,
  OnInit,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  HostListener,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LOGO_FULL, LOGO_WHITE } from '../../core/constants/logo.constants';
import { SeoService } from '../../core/services/seo.service';
import {
  ARCHITECTURE_HEADER,
  ARCHITECTURE_LAYERS,
  BEFORE_AFTER_DATA,
  BEFORE_AFTER_HEADER,
  CLOSING_CONTENT,
  COMPLEMENTARY_MODULES,
  CONTACT_CONFIG,
  CUSTOM_SECTOR_CARD,
  DESKTOP_MOBILE_TOUR_HEADER,
  FAQ_DATA,
  FAQ_HEADER,
  FIT_FILTER_DATA,
  FIT_FILTER_HEADER,
  HEADER_NAV,
  HERO_CONTENT,
  HOME_SEO,
  IMPACT_HEADER,
  IMPACT_SCENARIOS,
  IMPLEMENTATION_HEADER,
  IMPLEMENTATION_STEPS,
  SECTORS_DATA,
  SectorConfig,
  buildWhatsAppUrl,
} from './data/landing-content.data';
import { DesktopMobileTourComponent } from './components/desktop-mobile-tour/desktop-mobile-tour';
import { B2bLeadFormComponent } from './components/b2b-lead-form/b2b-lead-form';
import { DemoModalComponent, DemoModalIntent } from './components/demo-modal/demo-modal';

interface PresentationSlide {
  id: string;
  label: string;
}

@Component({
  selector: 'um-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    DesktopMobileTourComponent,
    B2bLeadFormComponent,
    DemoModalComponent,
  ],
  template: `
    <div
      class="landing"
      id="inicio"
      [class.is-scrolled]="isScrolled()"
      [class.is-presentation]="presentationMode()"
    >
      <!-- Fondo arquitectónico sobrio -->
      <div class="ambient-canvas" aria-hidden="true">
        <div class="blueprint-grid"></div>
        <div class="ambient-glow glow-navy"></div>
        <div class="ambient-glow glow-orange"></div>
      </div>

      <!-- ══════════════════════════════════════════════════ -->
      <!-- HEADER / NAVEGACIÓN CONSULTIVA B2B -->
      <!-- ══════════════════════════════════════════════════ -->
      <nav class="nav" [class.scrolled]="isScrolled()" aria-label="Navegación principal">
        <div
          class="scroll-progress-bar"
          aria-hidden="true"
          [style.transform]="'scaleX(' + scrollProgress() + ')'"
        ></div>
        <div class="nav-inner">
          <a class="nav-logo" routerLink="/" (click)="closeMobileMenu()">
            <img class="nav-logo-img" [src]="logoFull" alt="ActuaYa" />
          </a>

          <div class="nav-links">
            @for (link of headerNav.links; track link.fragment) {
              <a [href]="'#' + link.fragment" (click)="scrollTo($event, link.fragment)">
                {{ link.label }}
              </a>
            }
          </div>

          <div class="nav-actions">
            <a class="btn-nav-client" [routerLink]="headerNav.clientAccessRoute">
              {{ headerNav.clientAccessLabel }}
            </a>
            <button type="button" class="btn-nav-cta" (click)="scrollToClosing()">
              {{ headerNav.primaryCtaLabel }}
            </button>
            <button
              type="button"
              class="nav-burger"
              [attr.aria-expanded]="mobileMenuOpen()"
              aria-label="Abrir menú de navegación"
              (click)="toggleMobileMenu()"
            >
              <span class="material-symbols-rounded">{{ mobileMenuOpen() ? 'close' : 'menu' }}</span>
            </button>
          </div>
        </div>

        <div class="mobile-drawer-wrap" [class.is-open]="mobileMenuOpen()">
          <div class="mobile-drawer">
            @for (link of headerNav.links; track link.fragment) {
              <a [href]="'#' + link.fragment" (click)="scrollTo($event, link.fragment)">
                {{ link.label }}
              </a>
            }
            <a routerLink="/resumen-ejecutivo" (click)="closeMobileMenu()">
              Resumen ejecutivo (1 página)
            </a>
            <div class="mobile-drawer-actions">
              <a
                class="btn-outline-sm"
                [routerLink]="headerNav.clientAccessRoute"
                (click)="closeMobileMenu()"
              >
                {{ headerNav.clientAccessLabel }}
              </a>
              <button
                type="button"
                class="btn-primary-sm"
                (click)="closeMobileMenu(); scrollToClosing()"
              >
                Solicitar demo
              </button>
            </div>
          </div>
        </div>
      </nav>

      <!-- ══════════════════════════════════════════════════ -->
      <!-- BLOQUE 1: HERO CONSULTIVO + SELECTOR DE NICHOS -->
      <!-- ══════════════════════════════════════════════════ -->
      <header class="hero-section" id="bloque-hero">
        <div class="container">
          <div class="hero-grid">
            <div class="hero-copy">
              <span class="eyebrow-pill">
                <span class="dot"></span>
                {{ hero.badge }}
              </span>

              <h1 class="hero-title">{{ hero.title }}</h1>
              <p class="hero-subtitle">{{ hero.subtitle }}</p>

              <div class="hero-ctas">
                <button type="button" class="btn-cta-orange" (click)="scrollToClosing()">
                  <span>{{ hero.ctaPrimary }}</span>
                  <span class="material-symbols-rounded">arrow_forward</span>
                </button>
              </div>
            </div>

            <div class="hero-visual">
              <div class="hero-art-card">
                <img
                  src="/assets/images/actuaya-hero-platform.jpg"
                  alt="ActuaYa: planeación en escritorio conectada con ejecución móvil por sector empresarial"
                  class="hero-art-img"
                />
              </div>
            </div>
          </div>

          <!-- Selector Rápido e Interactivo de Nichos -->
          <div class="niche-selector-block" id="sectores">
            <div class="selector-head">
              <span class="selector-kicker">{{ hero.selectorEyebrow }}</span>
            </div>

            <div class="niche-tabs" role="tablist" aria-label="Sectores empresariales">
              @for (sec of sectors; track sec.slug) {
                <button
                  type="button"
                  role="tab"
                  class="niche-tab"
                  [class.active]="activeSectorSlug() === sec.slug"
                  [attr.aria-selected]="activeSectorSlug() === sec.slug"
                  (click)="selectSector(sec.slug)"
                >
                  <span class="material-symbols-rounded niche-icon">{{ sec.icon }}</span>
                  <span class="niche-tab-text">
                    <strong>{{ sec.shortName }}</strong>
                    <small [class]="'st-' + sec.status">{{ sec.statusLabel }}</small>
                  </span>
                </button>
              }
            </div>

            <!-- Vista Previa Ejecutiva del Sector Seleccionado -->
            @if (activeSector(); as sec) {
              <div class="niche-preview-card" role="tabpanel">
                <div class="preview-main">
                  <div class="preview-meta-row">
                    <span class="status-tag" [class]="'status-' + sec.status">
                      {{ sec.statusLabel }}
                    </span>
                    <span class="focus-summary">{{ sec.focus }}</span>
                  </div>

                  <h2>{{ sec.name }}</h2>
                  <p class="preview-headline">{{ sec.headline }}</p>

                  <!-- Dolor operativo principal -->
                  <div class="pain-callout">
                    <span class="material-symbols-rounded">report_problem</span>
                    <div>
                      <strong>Dolor operativo que resuelve:</strong>
                      <p>{{ sec.operationalProblem }}</p>
                    </div>
                  </div>

                  <!-- Sincronía Escritorio + Móvil del sector -->
                  <div class="sync-columns">
                    <div class="sync-box">
                      <div class="sync-box-title">
                        <span class="material-symbols-rounded">desktop_windows</span>
                        <strong>Qué controlas en Escritorio</strong>
                      </div>
                      <p>{{ sec.desktopControlSummary }}</p>
                    </div>

                    <div class="sync-box">
                      <div class="sync-box-title">
                        <span class="material-symbols-rounded">smartphone</span>
                        <strong>Qué reporta tu equipo en Móvil</strong>
                      </div>
                      <p>{{ sec.mobileReportSummary }}</p>
                    </div>
                  </div>

                  <div class="preview-actions">
                    <a class="btn-navy-solid" [routerLink]="['/sectores', sec.slug]">
                      <span>Explorar página de {{ sec.shortName }}</span>
                      <span class="material-symbols-rounded">arrow_forward</span>
                    </a>
                    <button
                      type="button"
                      class="btn-outline-navy"
                      (click)="scrollToClosing()"
                    >
                      <span>{{ sec.ctaSecondary }}</span>
                    </button>
                  </div>
                </div>

                <aside class="preview-aside">
                  <div class="sector-visual-frame">
                    <img
                      [src]="sec.illustration"
                      [alt]="sec.illustrationAlt"
                      loading="lazy"
                    />
                    <div class="visual-caption">
                      <span class="material-symbols-rounded">{{ sec.illustrationIcon }}</span>
                      <span>{{ sec.illustrationCaption }}</span>
                    </div>
                  </div>

                  <div class="connected-chips">
                    <span class="chips-label">Conectado sin reprocesos con:</span>
                    <div class="chips-row">
                      @for (conn of sec.suiteConnections; track conn.moduleName) {
                        <span class="suite-pill">{{ conn.moduleName }}</span>
                      }
                    </div>
                  </div>
                </aside>
              </div>
            }

            <!-- Franja consultiva destacada para otros nichos B2B -->
            <div class="custom-niche-strip">
              <div class="strip-copy">
                <div class="strip-icon-wrap" aria-hidden="true">
                  <span class="material-symbols-rounded">tune</span>
                </div>
                <div class="strip-text">
                  <span class="strip-badge">
                    <span class="strip-badge-dot"></span>
                    Módulo a la medida
                  </span>
                  <strong>{{ customSectorCard.title }}</strong>
                  <p>{{ customSectorCard.description }}</p>
                </div>
              </div>
              <button
                type="button"
                class="btn-strip-cta"
                (click)="openDemoModal('sector-nuevo', 'Otro sector (a la medida)')"
              >
                <span>{{ customSectorCard.ctaLabel }}</span>
                <span class="material-symbols-rounded btn-strip-arrow">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <!-- ══════════════════════════════════════════════════ -->
      <!-- BLOQUE 2: EL "ANTES Y DESPUÉS" OPERATIVO -->
      <!-- ══════════════════════════════════════════════════ -->
      <section class="section section-white" id="antes-despues">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">{{ beforeAfterHeader.badge }}</span>
            <h2>{{ beforeAfterHeader.title }}</h2>
            <p>{{ beforeAfterHeader.subtitle }}</p>
          </div>

          <div class="contrast-grid">
            <div class="contrast-card is-before">
              <div class="contrast-head">
                <span class="contrast-tag">{{ beforeAfterHeader.beforeColTag }}</span>
                <h3>{{ beforeAfterHeader.beforeColTitle }}</h3>
              </div>
              <ul>
                @for (item of beforeAfter; track item.area) {
                  <li>
                    <span class="material-symbols-rounded icon-no">cancel</span>
                    <div>
                      <strong>{{ item.area }}</strong>
                      <p>{{ item.traditional }}</p>
                    </div>
                  </li>
                }
              </ul>
            </div>

            <div class="contrast-card is-after">
              <div class="contrast-head">
                <span class="contrast-tag">{{ beforeAfterHeader.afterColTag }}</span>
                <h3>{{ beforeAfterHeader.afterColTitle }}</h3>
              </div>
              <ul>
                @for (item of beforeAfter; track item.area) {
                  <li>
                    <span class="material-symbols-rounded icon-yes">check_circle</span>
                    <div>
                      <strong>{{ item.area }}</strong>
                      <p>{{ item.actuaya }}</p>
                    </div>
                  </li>
                }
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- ══════════════════════════════════════════════════ -->
      <!-- BLOQUE 3: ARQUITECTURA DE VALOR EN 3 CAPAS -->
      <!-- ══════════════════════════════════════════════════ -->
      <section class="section section-porcelain" id="arquitectura">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker orange">{{ architectureHeader.badge }}</span>
            <h2>{{ architectureHeader.title }}</h2>
            <p>{{ architectureHeader.subtitle }}</p>
          </div>

          <div class="layers-stack">
            @for (layer of architectureLayers; track layer.layerNumber) {
              <article class="layer-card" [class]="'tone-' + layer.tone">
                <div class="layer-badge-col">
                  <span class="layer-number">{{ layer.layerNumber }}</span>
                  <span class="material-symbols-rounded layer-icon">{{ layer.icon }}</span>
                </div>
                <div class="layer-body">
                  <span class="layer-tag">{{ layer.tag }}</span>
                  <h3>{{ layer.title }}</h3>
                  <p>{{ layer.description }}</p>
                </div>
                <ul class="layer-points">
                  @for (pt of layer.items; track pt) {
                    <li>
                      <span class="material-symbols-rounded">done</span>
                      <span>{{ pt }}</span>
                    </li>
                  }
                </ul>
              </article>
            }
          </div>

          <!-- Módulos Transversales de Respaldo -->
          <div class="transversal-bar">
            <div class="transversal-bar-head">
              <strong>Módulos transversales disponibles para conectar con tu operación:</strong>
              <span>Se activan según la etapa y madurez de tu empresa, sin migrar de plataforma.</span>
            </div>
            <div class="transversal-grid">
              @for (mod of transversalModules; track mod.id) {
                <div class="transversal-card">
                  <div class="t-head">
                    <span class="material-symbols-rounded">{{ mod.icon }}</span>
                    <div>
                      <strong>{{ mod.name }}</strong>
                      <small>{{ mod.tag }}</small>
                    </div>
                  </div>
                  <p>{{ mod.description }}</p>
                </div>
              }
            </div>
          </div>
        </div>
      </section>

      <!-- ══════════════════════════════════════════════════ -->
      <!-- BLOQUE 4: RECORRIDO VISUAL "ESCRITORIO + MÓVIL" -->
      <!-- ══════════════════════════════════════════════════ -->
      <section class="section section-white" id="como-funciona">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">{{ tourHeader.badge }}</span>
            <h2>{{ tourHeader.title }}</h2>
            <p>{{ tourHeader.subtitle }}</p>
          </div>

          <um-desktop-mobile-tour />
        </div>
      </section>

      <!-- ══════════════════════════════════════════════════ -->
      <!-- BLOQUE 6: PROCESO DE IMPLEMENTACIÓN EN 4 PASOS -->
      <!-- ══════════════════════════════════════════════════ -->
      <section class="section section-porcelain" id="implementacion">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker orange">{{ implementationHeader.badge }}</span>
            <h2>{{ implementationHeader.title }}</h2>
            <p>{{ implementationHeader.subtitle }}</p>
          </div>

          <div class="implementation-grid">
            @for (step of implementationSteps; track step.number) {
              <article class="impl-card">
                <div class="impl-top">
                  <span class="impl-num">{{ step.number }}</span>
                  <span class="material-symbols-rounded impl-icon">{{ step.icon }}</span>
                </div>
                <h3>{{ step.title }}</h3>
                <p>{{ step.description }}</p>
                <div class="impl-deliverable">{{ step.deliverable }}</div>
              </article>
            }
          </div>
        </div>
      </section>

      <!-- ══════════════════════════════════════════════════ -->
      <!-- BLOQUE 7: FILTRO "PARA QUIÉN SÍ ES / PARA QUIÉN NO ES" -->
      <!-- ══════════════════════════════════════════════════ -->
      <section class="section section-white" id="para-quien">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">{{ fitFilterHeader.badge }}</span>
            <h2>{{ fitFilterHeader.title }}</h2>
            <p>{{ fitFilterHeader.subtitle }}</p>
          </div>

          <div class="fit-grid">
            <div class="fit-card fit-yes">
              <div class="fit-head">
                <span class="material-symbols-rounded">verified</span>
                <div>
                  <h3>{{ fitFilter.yesTitle }}</h3>
                  <span>{{ fitFilter.yesSubtitle }}</span>
                </div>
              </div>
              <ul>
                @for (pt of fitFilter.yesPoints; track pt) {
                  <li>
                    <span class="material-symbols-rounded">check_circle</span>
                    <span>{{ pt }}</span>
                  </li>
                }
              </ul>
            </div>

            <div class="fit-card fit-no">
              <div class="fit-head">
                <span class="material-symbols-rounded">do_not_disturb_on</span>
                <div>
                  <h3>{{ fitFilter.noTitle }}</h3>
                  <span>{{ fitFilter.noSubtitle }}</span>
                </div>
              </div>
              <ul>
                @for (pt of fitFilter.noPoints; track pt) {
                  <li>
                    <span class="material-symbols-rounded">remove_circle_outline</span>
                    <span>{{ pt }}</span>
                  </li>
                }
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- ══════════════════════════════════════════════════ -->
      <!-- BLOQUE 8: ESCENARIOS DE IMPACTO (RETO → SOLUCIÓN → RESULTADO) -->
      <!-- ══════════════════════════════════════════════════ -->
      <section class="section section-porcelain" id="impacto">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker orange">{{ impactHeader.badge }}</span>
            <h2>{{ impactHeader.title }}</h2>
            <p>{{ impactHeader.subtitle }}</p>
          </div>

          <div class="scenarios-grid">
            @for (sc of impactScenarios; track sc.id) {
              <article class="scenario-card">
                <span class="scenario-context">{{ sc.sectorContext }}</span>

                <div class="scenario-block">
                  <span class="sc-label label-risk">Reto operativo</span>
                  <p>{{ sc.challenge }}</p>
                </div>

                <div class="scenario-block">
                  <span class="sc-label label-action">Cómo se resuelve con ActuaYa</span>
                  <p>{{ sc.solution }}</p>
                </div>

                <div class="scenario-block is-outcome">
                  <span class="sc-label label-result">Resultado observable</span>
                  <p>{{ sc.expectedOutcome }}</p>
                </div>
              </article>
            }
          </div>
        </div>
      </section>

      <!-- ══════════════════════════════════════════════════ -->
      <!-- BLOQUE 9: PREGUNTAS FRECUENTES PARA DECISORES B2B -->
      <!-- ══════════════════════════════════════════════════ -->
      <section class="section section-white" id="faq">
        <div class="container faq-container">
          <div class="section-header">
            <span class="section-kicker">{{ faqHeader.badge }}</span>
            <h2>{{ faqHeader.title }}</h2>
            <p>{{ faqHeader.subtitle }}</p>
          </div>

          <div class="faq-list">
            @for (item of faqs; track item.question; let idx = $index) {
              <div class="faq-item" [class.open]="openFaqIndex() === idx">
                <button
                  type="button"
                  class="faq-trigger"
                  [attr.aria-expanded]="openFaqIndex() === idx"
                  (click)="toggleFaq(idx)"
                >
                  <span>{{ item.question }}</span>
                  <span class="material-symbols-rounded">
                    {{ openFaqIndex() === idx ? 'remove' : 'add' }}
                  </span>
                </button>
                @if (openFaqIndex() === idx) {
                  <div class="faq-answer">
                    <p>{{ item.answer }}</p>
                  </div>
                }
              </div>
            }
          </div>
        </div>
      </section>

      <!-- ══════════════════════════════════════════════════ -->
      <!-- BLOQUE 10: CIERRE CONSULTIVO + CALIFICACIÓN B2B -->
      <!-- ══════════════════════════════════════════════════ -->
      <section class="closing-section" id="contacto">
        <div class="container closing-grid">
          <div class="closing-copy">
            <span class="closing-kicker">{{ closing.badge }}</span>
            <h2>{{ closing.title }}</h2>
            <p class="closing-lead">{{ closing.subtitle }}</p>

            <ul class="closing-trust">
              @for (pt of closing.trustPoints; track pt) {
                <li>
                  <span class="material-symbols-rounded">check_circle</span>
                  <span>{{ pt }}</span>
                </li>
              }
            </ul>

            <div class="closing-direct-box">
              <span class="direct-label">
                ¿Prefieres escribirnos ahora sobre <strong>{{ activeSector().shortName }}</strong>?
              </span>
              <div class="direct-buttons">
                <a
                  class="btn-wa-closing"
                  [href]="activeSectorWhatsAppUrl()"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span class="material-symbols-rounded">chat</span>
                  <span>Hablar por WhatsApp ({{ contact.whatsappDisplay }})</span>
                </a>
                <a
                  class="btn-brief-closing"
                  [routerLink]="['/resumen-ejecutivo', activeSector().slug]"
                >
                  <span class="material-symbols-rounded">description</span>
                  <span>Descargar resumen ejecutivo (1 pág.)</span>
                </a>
              </div>
            </div>
          </div>

          <div class="closing-form-col">
            @if (presentationMode() && !showFormInPresentation()) {
              <div class="presentation-closing-card">
                <span class="material-symbols-rounded">present_to_all</span>
                <h3>Siguiente paso de nuestra reunión</h3>
                <p>
                  Definamos el alcance inicial para <strong>{{ activeSector().shortName }}</strong>,
                  los archivos de Excel a migrar y la fecha de arranque con tu equipo.
                </p>
                <button
                  type="button"
                  class="btn-cta-orange"
                  (click)="showFormInPresentation.set(true)"
                >
                  <span>Registrar datos de calificación</span>
                  <span class="material-symbols-rounded">assignment</span>
                </button>
                <a
                  class="btn-brief-inline"
                  [routerLink]="['/resumen-ejecutivo', activeSector().slug]"
                >
                  Abrir ficha ejecutiva de 1 página para enviar a socios →
                </a>
              </div>
            } @else {
              <um-b2b-lead-form [selectedSectorName]="activeSector().shortName" />
            }
          </div>
        </div>
      </section>

      <!-- ══════════════════════════════════════════════════ -->
      <!-- FOOTER INSTITUCIONAL B2B -->
      <!-- ══════════════════════════════════════════════════ -->
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <img [src]="logoWhite" alt="ActuaYa" class="footer-logo" />
              <p>
                Plataforma operativa B2B configurada para la realidad de cada sector empresarial.
                Planifica en el escritorio, ejecuta en el móvil.
              </p>
            </div>

            <div class="footer-col">
              <h4>Soluciones por sector</h4>
              @for (sec of sectors; track sec.slug) {
                <a [routerLink]="['/sectores', sec.slug]">{{ sec.shortName }}</a>
              }
            </div>

            <div class="footer-col">
              <h4>Recursos comerciales</h4>
              <a href="#como-funciona" (click)="scrollTo($event, 'como-funciona')">
                Recorrido Escritorio + Móvil
              </a>
              <a href="#implementacion" (click)="scrollTo($event, 'implementacion')">
                Proceso de implementación
              </a>
              <a routerLink="/resumen-ejecutivo">Resumen ejecutivo imprimible</a>
              <a [routerLink]="headerNav.clientAccessRoute">Acceso clientes</a>
            </div>

            <div class="footer-col">
              <h4>Contacto comercial</h4>
              <a [href]="advisorWhatsAppUrl" target="_blank" rel="noopener noreferrer">
                WhatsApp: {{ contact.whatsappDisplay }}
              </a>
              <a [href]="'mailto:' + contact.email">{{ contact.email }}</a>
              <span>{{ contact.location }}</span>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© {{ currentYear }} ActuaYa · Todos los derechos reservados.</span>
            <button
              type="button"
              class="btn-presentation-toggle"
              (click)="togglePresentationMode()"
            >
              <span class="material-symbols-rounded">
                {{ presentationMode() ? 'close_fullscreen' : 'slideshow' }}
              </span>
              <span>
                {{ presentationMode() ? 'Salir de modo presentación' : 'Modo presentación' }}
              </span>
            </button>
          </div>
        </div>
      </footer>

      <!-- Barra flotante sutil exclusiva del Modo Presentación (?presentacion=true) -->
      @if (presentationMode()) {
        <div class="presenter-dock" role="region" aria-label="Controles de modo presentación">
          <span class="presenter-label">
            Presentación · {{ activeSlideIndex() + 1 }}/{{ slides.length }}:
            <strong>{{ slides[activeSlideIndex()].label }}</strong>
          </span>
          <div class="presenter-buttons">
            <button
              type="button"
              aria-label="Bloque anterior (Tecla arriba)"
              [disabled]="activeSlideIndex() === 0"
              (click)="stepSlide(-1)"
            >
              <span class="material-symbols-rounded">keyboard_arrow_up</span>
            </button>
            <button
              type="button"
              aria-label="Siguiente bloque (Tecla abajo)"
              [disabled]="activeSlideIndex() === slides.length - 1"
              (click)="stepSlide(1)"
            >
              <span class="material-symbols-rounded">keyboard_arrow_down</span>
            </button>
            <button
              type="button"
              class="presenter-exit"
              (click)="togglePresentationMode()"
            >
              Salir
            </button>
          </div>
        </div>
      }

      <um-demo-modal
        [open]="demoModalOpen()"
        [intent]="demoModalIntent()"
        [preselectedSector]="demoModalSector()"
        [contextLabel]="demoModalContext()"
        (closed)="demoModalOpen.set(false)"
      />
    </div>
  `,
  styleUrl: 'home.scss',
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);
  private readonly el = inject(ElementRef<HTMLElement>);

  readonly logoFull = LOGO_FULL;
  readonly logoWhite = LOGO_WHITE;

  readonly headerNav = HEADER_NAV;
  readonly hero = HERO_CONTENT;
  readonly sectors = SECTORS_DATA;
  readonly customSectorCard = CUSTOM_SECTOR_CARD;
  readonly beforeAfterHeader = BEFORE_AFTER_HEADER;
  readonly beforeAfter = BEFORE_AFTER_DATA;
  readonly architectureHeader = ARCHITECTURE_HEADER;
  readonly architectureLayers = ARCHITECTURE_LAYERS;
  readonly transversalModules = COMPLEMENTARY_MODULES;
  readonly tourHeader = DESKTOP_MOBILE_TOUR_HEADER;
  readonly implementationHeader = IMPLEMENTATION_HEADER;
  readonly implementationSteps = IMPLEMENTATION_STEPS;
  readonly fitFilterHeader = FIT_FILTER_HEADER;
  readonly fitFilter = FIT_FILTER_DATA;
  readonly impactHeader = IMPACT_HEADER;
  readonly impactScenarios = IMPACT_SCENARIOS;
  readonly faqHeader = FAQ_HEADER;
  readonly faqs = FAQ_DATA;
  readonly closing = CLOSING_CONTENT;
  readonly contact = CONTACT_CONFIG;
  readonly advisorWhatsAppUrl = buildWhatsAppUrl(CONTACT_CONFIG.defaultAdvisorMessage);
  readonly currentYear = new Date().getFullYear();

  readonly slides: PresentationSlide[] = [
    { id: 'bloque-hero', label: 'Propuesta de valor' },
    { id: 'sectores', label: 'Selector por sector' },
    { id: 'antes-despues', label: 'Antes vs. ActuaYa' },
    { id: 'arquitectura', label: 'Arquitectura en 3 capas' },
    { id: 'como-funciona', label: 'Escritorio + Móvil' },
    { id: 'implementacion', label: 'Implementación (4 pasos)' },
    { id: 'para-quien', label: 'Para quién aplica' },
    { id: 'impacto', label: 'Escenarios de impacto' },
    { id: 'faq', label: 'Preguntas frecuentes' },
    { id: 'contacto', label: 'Cierre y siguiente paso' },
  ];

  readonly activeSectorSlug = signal<string>(SECTORS_DATA[0].slug);
  readonly activeSector = computed<SectorConfig>(
    () => this.sectors.find((s) => s.slug === this.activeSectorSlug()) || this.sectors[0]
  );

  readonly isScrolled = signal(false);
  readonly scrollProgress = signal(0);
  readonly mobileMenuOpen = signal(false);
  readonly openFaqIndex = signal<number | null>(0);
  readonly copiedSectorLink = signal(false);

  // Modo presentación (?presentacion=true)
  readonly presentationMode = signal(false);
  readonly showFormInPresentation = signal(false);
  readonly activeSlideIndex = signal(0);

  // Modal puntual para proponer nuevo sector
  readonly demoModalOpen = signal(false);
  readonly demoModalIntent = signal<DemoModalIntent>('demo');
  readonly demoModalSector = signal(SECTORS_DATA[0].name);
  readonly demoModalContext = signal('');

  private scrollHandler?: () => void;
  private revealObserver?: IntersectionObserver;

  ngOnInit(): void {
    this.seo.update({
      title: HOME_SEO.title,
      description: HOME_SEO.description,
      ogTitle: HOME_SEO.ogTitle,
      ogDescription: HOME_SEO.ogDescription,
      canonicalUrl: `${CONTACT_CONFIG.domain}/`,
    });

    this.route.queryParamMap.subscribe((params) => {
      const pres = params.get('presentacion');
      this.presentationMode.set(pres === 'true' || pres === '1');

      const secParam = params.get('sector');
      if (secParam) {
        const match = this.sectors.find(
          (s) => s.slug === secParam || s.aliases?.includes(secParam)
        );
        if (match) this.activeSectorSlug.set(match.slug);
      }
    });
  }

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;
    this.updateScrollMetrics();
    this.scrollHandler = () => {
      this.updateScrollMetrics();
      if (this.presentationMode()) {
        this.syncActiveSlideFromScroll();
      }
    };
    window.addEventListener('scroll', this.scrollHandler, { passive: true });
    this.initScrollReveal();
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined' && this.scrollHandler) {
      window.removeEventListener('scroll', this.scrollHandler);
    }
    this.revealObserver?.disconnect();
  }

  private updateScrollMetrics(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const scrollTop = window.scrollY || 0;
    this.isScrolled.set(scrollTop > 18);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
    this.scrollProgress.set(ratio);
  }

  private initScrollReveal(): void {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const root: HTMLElement = this.el.nativeElement;
    const groups: { selector: string; variant: 'sr-up' | 'sr-left' | 'sr-right' | 'sr-scale'; stagger?: number }[] = [
      { selector: '.section-header', variant: 'sr-up' },
      { selector: '.selector-head', variant: 'sr-up' },
      { selector: '.niche-tab', variant: 'sr-up', stagger: 60 },
      { selector: '.niche-preview-card', variant: 'sr-scale' },
      { selector: '.custom-niche-strip', variant: 'sr-scale' },
      { selector: '.contrast-card.is-before', variant: 'sr-left' },
      { selector: '.contrast-card.is-after', variant: 'sr-right', stagger: 90 },
      { selector: '.layer-card', variant: 'sr-up', stagger: 90 },
      { selector: '.transversal-bar', variant: 'sr-up' },
      { selector: '.transversal-card', variant: 'sr-up', stagger: 60 },
      { selector: 'um-desktop-mobile-tour', variant: 'sr-scale' },
      { selector: '.impl-card', variant: 'sr-up', stagger: 75 },
      { selector: '.fit-card.fit-yes', variant: 'sr-left' },
      { selector: '.fit-card.fit-no', variant: 'sr-right', stagger: 90 },
      { selector: '.scenario-card', variant: 'sr-up', stagger: 85 },
      { selector: '.faq-item', variant: 'sr-up', stagger: 55 },
      { selector: '.closing-copy', variant: 'sr-left' },
      { selector: '.closing-form-col', variant: 'sr-right', stagger: 90 },
      { selector: '.footer-col', variant: 'sr-up', stagger: 65 },
    ];

    const targets: HTMLElement[] = [];

    for (const group of groups) {
      const nodes = Array.from(root.querySelectorAll<HTMLElement>(group.selector));
      nodes.forEach((node, idx) => {
        if (node.dataset['srInit']) return;
        node.dataset['srInit'] = '1';
        node.classList.add('sr-item', group.variant);
        const delayMs = group.stagger ? Math.min(idx % 6, 5) * group.stagger : 0;
        if (delayMs > 0) {
          node.style.setProperty('--sr-delay', `${delayMs}ms`);
        }

        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.94) {
          node.classList.add('sr-visible');
        } else {
          targets.push(node);
        }
      });
    }

    if (targets.length === 0) return;

    this.revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add('sr-visible');
            this.revealObserver?.unobserve(el);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    for (const node of targets) {
      this.revealObserver.observe(node);
    }
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (!this.presentationMode()) return;
    const target = event.target as HTMLElement | null;
    const tag = target?.tagName?.toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    if (event.key === 'ArrowDown' || event.key === 'PageDown') {
      event.preventDefault();
      this.stepSlide(1);
    } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
      event.preventDefault();
      this.stepSlide(-1);
    } else if (event.key === 'Escape') {
      this.togglePresentationMode();
    }
  }

  selectSector(slug: string): void {
    this.activeSectorSlug.set(slug);
    this.copiedSectorLink.set(false);
  }

  activeSectorWhatsAppUrl(): string {
    return buildWhatsAppUrl(this.activeSector().whatsappMessage);
  }

  copyActiveSectorLink(): void {
    const url = `${CONTACT_CONFIG.domain}/sectores/${this.activeSector().slug}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        this.copiedSectorLink.set(true);
        setTimeout(() => this.copiedSectorLink.set(false), 2400);
      });
    }
  }

  toggleFaq(index: number): void {
    this.openFaqIndex.set(this.openFaqIndex() === index ? null : index);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.set(!this.mobileMenuOpen());
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  scrollTo(event: Event, elementId: string): void {
    event.preventDefault();
    this.closeMobileMenu();
    this.scrollToId(elementId);
  }

  scrollToClosing(): void {
    this.scrollToId('contacto');
  }

  openDemoModal(intent: DemoModalIntent, sectorName?: string, context = ''): void {
    this.demoModalIntent.set(intent);
    this.demoModalSector.set(sectorName || this.activeSector().name);
    this.demoModalContext.set(context);
    this.demoModalOpen.set(true);
  }

  togglePresentationMode(): void {
    const next = !this.presentationMode();
    this.presentationMode.set(next);
    this.showFormInPresentation.set(false);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { presentacion: next ? 'true' : null },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  stepSlide(delta: number): void {
    const next = Math.min(
      this.slides.length - 1,
      Math.max(0, this.activeSlideIndex() + delta)
    );
    this.activeSlideIndex.set(next);
    this.scrollToId(this.slides[next].id);
  }

  private scrollToId(id: string): void {
    if (typeof document === 'undefined') return;
    const target = this.el.nativeElement.querySelector(`#${id}`) || document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  private syncActiveSlideFromScroll(): void {
    if (typeof window === 'undefined') return;
    const viewportTrigger = window.innerHeight * 0.34;
    let bestIdx = 0;
    this.slides.forEach((slide, idx) => {
      const node = document.getElementById(slide.id);
      if (node) {
        const rect = node.getBoundingClientRect();
        if (rect.top <= viewportTrigger) {
          bestIdx = idx;
        }
      }
    });
    this.activeSlideIndex.set(bestIdx);
  }
}
