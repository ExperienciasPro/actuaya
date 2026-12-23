import {
  Component,
  signal,
  computed,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  inject,
  NgZone,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LOGO_FULL, LOGO_WHITE } from '../../core/constants/logo.constants';
import {
  SECTORS_DATA,
  CUSTOM_SECTOR_CARD,
  COMPLEMENTARY_MODULES,
  INTEGRATION_FLOWS,
  BEFORE_AFTER_DATA,
  PLANS_DATA,
  FAQ_DATA,
  CONTACT_CONFIG,
  SectorConfig,
  PlanConfig,
  buildWhatsAppUrl,
} from './data/sectors.data';
import { HeroPreviewComponent } from './components/hero-preview/hero-preview';
import { DemoModalComponent, DemoModalIntent } from './components/demo-modal/demo-modal';

/**
 * ═══════════════════════════════════════════════════════════════
 * HomeComponent — Frontend Público ActuaYa (SaaS Vertical Modular)
 * ═══════════════════════════════════════════════════════════════
 *
 * Identidad alineada al logotipo oficial ActuaYa:
 *   • Azul Cobalto Real (#1A318C) — "actúa"
 *   • Naranja Acción (#F4790F)    — "ya."
 *   • Porcelana Arquitectónica (#F4F6FB)
 *
 * Técnicas visuales:
 *   • Glassmorphism (navbar flotante, badges de telemetría, paneles)
 *   • Soft Neumorphism (tabs táctiles, pozos métricos, tarjetas)
 *   • Scroll Parallax ligero (--scroll-y vía rAF)
 *   • Text Reveal editorial con máscara de línea
 *   • Expand fluido (CSS grid-template-rows 0fr -> 1fr)
 *   • 3 ilustraciones 3D a medida en paleta oficial
 */
@Component({
  selector: 'um-home',
  standalone: true,
  imports: [RouterLink, CommonModule, HeroPreviewComponent, DemoModalComponent],
  template: `
    <div class="landing" id="inicio" [class.is-scrolled]="isScrolled()">
      <!-- Capas ambientales con Parallax sutil -->
      <div class="parallax-backdrop" aria-hidden="true">
        <div class="blueprint-grid"></div>
        <div class="ambient-orb orb-navy"></div>
        <div class="ambient-orb orb-orange"></div>
      </div>

      <!-- ══════════════════════════════════════ -->
      <!-- SECCIÓN 1: NAVBAR (GLASSMORPHISM) -->
      <!-- ══════════════════════════════════════ -->
      <nav class="nav" [class.scrolled]="isScrolled()" aria-label="Navegación principal">
        <div class="nav-inner">
          <a class="nav-logo" routerLink="/" (click)="closeMobileMenu()">
            <img class="nav-logo-img" [src]="logoFull" alt="ActuaYa" />
          </a>

          <div class="nav-links">
            <a href="#sectores" (click)="scrollTo($event, 'sectores')">Sectores</a>
            <a href="#como-funciona" (click)="scrollTo($event, 'como-funciona')">Cómo funciona</a>
            <a href="#modulos-complementarios" (click)="scrollTo($event, 'modulos-complementarios')">Módulos complementarios</a>
            <a href="#planes" (click)="scrollTo($event, 'planes')">Planes</a>
          </div>

          <div class="nav-actions">
            <a class="btn-nav-login" routerLink="/login">Iniciar sesión</a>
            <button type="button" class="btn-nav-cta" (click)="openDemoModal('demo')">
              Solicitar demo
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
            <a href="#sectores" (click)="scrollTo($event, 'sectores')">Sectores</a>
            <a href="#como-funciona" (click)="scrollTo($event, 'como-funciona')">Cómo funciona</a>
            <a href="#modulos-complementarios" (click)="scrollTo($event, 'modulos-complementarios')">Módulos complementarios</a>
            <a href="#planes" (click)="scrollTo($event, 'planes')">Planes</a>
            <a href="#faq" (click)="scrollTo($event, 'faq')">Preguntas frecuentes</a>
            <div class="mobile-drawer-actions">
              <a class="btn-outline-full" routerLink="/login" (click)="closeMobileMenu()">Iniciar sesión</a>
              <button type="button" class="btn-primary-full" (click)="closeMobileMenu(); openDemoModal('demo')">
                Solicitar demo
              </button>
            </div>
          </div>
        </div>
      </nav>

      <!-- ══════════════════════════════════════ -->
      <!-- SECCIÓN 2: HERO (PROPUESTA VERTICAL) -->
      <!-- ══════════════════════════════════════ -->
      <header class="hero">
        <div class="container hero-grid">
          <div class="hero-content">
            <span class="hero-badge reveal revealed">
              <span class="badge-dot"></span>
              Módulos diseñados para cada sector empresarial
            </span>

            <h1 class="hero-title">
              <span class="line-mask"><span class="line-in d1">Tecnología a la medida</span></span>
              <span class="line-mask"><span class="line-in d2">de la operación de tu</span></span>
              <span class="line-mask"><span class="line-in d3 brand-highlight">sector empresarial.</span></span>
            </h1>

            <p class="hero-subtitle reveal revealed delay-1">
              Deja atrás el software genérico, los Excels sueltos y el desorden en WhatsApp. En ActuaYa creamos módulos operativos exclusivos para cada nicho y sector empresarial, conectados con finanzas, marketing y proyectos en una sola plataforma.
            </p>

            <div class="hero-actions reveal revealed delay-2">
              <a class="btn-action-lg" href="#sectores" (click)="scrollTo($event, 'sectores')">
                Explorar soluciones por sector
                <span class="material-symbols-rounded">arrow_downward</span>
              </a>
              <button type="button" class="btn-neu-lg" (click)="openDemoModal('demo')">
                <span class="material-symbols-rounded">calendar_month</span>
                Agendar demostración
              </button>
            </div>

            <div class="hero-proof reveal revealed delay-3">
              <div class="proof-chip">
                <span class="material-symbols-rounded">category</span>
                <span>Módulos exclusivos por nicho</span>
              </div>
              <div class="proof-chip">
                <span class="material-symbols-rounded">devices</span>
                <span>Operación web y móvil</span>
              </div>
              <div class="proof-chip">
                <span class="material-symbols-rounded">hub</span>
                <span>Conectado con finanzas y ventas</span>
              </div>
            </div>
          </div>

          <!-- Visual derecho interactivo con switch Tablero / Ecosistema 3D + Parallax -->
          <div class="hero-visual reveal-right revealed delay-1">
            <div class="visual-mode-bar" role="tablist" aria-label="Modo de vista previa">
              <button
                type="button"
                role="tab"
                class="mode-btn"
                [class.active]="heroVisualMode() === 'board'"
                [attr.aria-selected]="heroVisualMode() === 'board'"
                (click)="heroVisualMode.set('board')"
              >
                <span class="material-symbols-rounded">dashboard</span>
                Explorar por sector
              </button>
              <button
                type="button"
                role="tab"
                class="mode-btn"
                [class.active]="heroVisualMode() === 'scene'"
                [attr.aria-selected]="heroVisualMode() === 'scene'"
                (click)="heroVisualMode.set('scene')"
              >
                <span class="material-symbols-rounded">view_in_ar</span>
                Ecosistema modular 3D
              </button>
            </div>

            @if (heroVisualMode() === 'board') {
              <div class="parallax-card">
                <um-hero-preview
                  [selectedSlug]="heroPreviewSlug()"
                  (sectorChange)="onHeroSectorChange($event)"
                />
              </div>
            } @else {
              <div class="scene-stage parallax-card">
                <img
                  src="/assets/images/actuaya-architecture-hub.jpg"
                  alt="Ecosistema modular ActuaYa: módulos exclusivos por sector conectados con finanzas, marketing y proyectos"
                  class="scene-img"
                />
                <div class="glass-float float-top">
                  <span class="float-dot"></span>
                  <div>
                    <strong>Módulos exclusivos por nicho</strong>
                    <span>Cada sector opera con sus propios flujos</span>
                  </div>
                </div>
                <div class="glass-float float-bottom">
                  <span class="material-symbols-rounded">hub</span>
                  <div>
                    <strong>Suite conectada en vivo</strong>
                    <span>Finanzas, marketing, proyectos y equipo</span>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </header>

      <!-- ══════════════════════════════════════ -->
      <!-- SECCIÓN 3: SOLUCIONES POR SECTOR -->
      <!-- ══════════════════════════════════════ -->
      <section class="section section-porcelain" id="sectores">
        <div class="container">
          <div class="section-header reveal">
            <span class="section-badge orange">MÓDULOS EXCLUSIVOS POR SECTOR Y NICHO</span>
            <h2 class="reveal-heading">
              <span class="line-mask"><span>Un módulo diseñado exactamente para cómo opera tu sector.</span></span>
            </h2>
            <p>
              No forzamos software genérico sobre tu negocio. Desarrollamos módulos verticales exclusivos para distintos nichos de mercado y seguimos sumando nuevos sectores empresariales dentro del mismo ecosistema.
            </p>
          </div>

          <!-- Selector neumórfico por pestañas -->
          <div class="sector-tabs reveal delay-1" role="tablist" aria-label="Sectores empresariales">
            @for (sec of sectors; track sec.slug) {
              <button
                type="button"
                role="tab"
                class="sector-tab"
                [class.active]="activeSectorSlug() === sec.slug"
                [class.is-available]="sec.status === 'disponible'"
                [attr.aria-selected]="activeSectorSlug() === sec.slug"
                (click)="selectSector(sec.slug)"
              >
                <span class="material-symbols-rounded tab-icon">{{ sec.icon }}</span>
                <span class="tab-copy">
                  <span class="tab-name">{{ sec.shortName }}</span>
                  <span class="tab-status" [class]="'st-' + sec.status">{{ sec.statusLabel }}</span>
                </span>
              </button>
            }
          </div>

          <!-- Panel protagonista con Glass + Neumorphism + Ilustración HVAC -->
          @if (activeSector(); as sec) {
            <div class="sector-spotlight reveal delay-2" role="tabpanel">
              <div class="spotlight-main">
                <div class="spotlight-top">
                  <span class="status-pill" [class]="'status-' + sec.status">
                    @if (sec.status === 'disponible') {
                      <span class="pulse-dot"></span>
                    }
                    {{ sec.statusLabel }}
                  </span>
                  <span class="spotlight-focus">{{ sec.focus }}</span>
                </div>

                <h3>{{ sec.name }}</h3>
                <p class="spotlight-problem">{{ sec.operationalProblem }}</p>

                <div class="spotlight-features">
                  <h4>Qué resuelve en tu operación diaria:</h4>
                  <ul>
                    @for (feat of sec.features; track feat) {
                      <li>
                        <span class="feat-check material-symbols-rounded">check_circle</span>
                        <span>{{ feat }}</span>
                      </li>
                    }
                  </ul>
                </div>

                <div class="spotlight-actions">
                  @if (sec.status === 'disponible') {
                    <a class="btn-navy-lg" [routerLink]="['/sectores', sec.slug]">
                      {{ sec.ctaPrimary }}
                      <span class="material-symbols-rounded">arrow_forward</span>
                    </a>
                    <button
                      type="button"
                      class="btn-action-outline-lg"
                      (click)="openDemoModal('piloto', sec.name, sec.ctaSecondary)"
                    >
                      {{ sec.ctaSecondary }}
                    </button>
                  } @else {
                    <button
                      type="button"
                      class="btn-action-lg"
                      (click)="openDemoModal('demo', sec.name, sec.ctaPrimary)"
                    >
                      {{ sec.ctaPrimary }}
                      <span class="material-symbols-rounded">arrow_forward</span>
                    </button>
                    <a class="btn-neu-lg" [routerLink]="['/sectores', sec.slug]">
                      Ver alcance del módulo
                    </a>
                  }
                </div>
              </div>

              <aside class="spotlight-side">
                @if (sec.slug === 'climatizacion-y-mantenimiento') {
                  <div class="side-illustration-card">
                    <img
                      src="/assets/images/actuaya-hero-hvac.jpg"
                      alt="Módulo vertical de mantenimiento de equipos y climatización ActuaYa"
                      loading="lazy"
                    />
                    <div class="side-caption">
                      <span class="material-symbols-rounded">qr_code_scanner</span>
                      <span>Trazabilidad por equipo desde el primer servicio</span>
                    </div>
                  </div>
                }

                <div class="side-card">
                  <span class="side-eyebrow">Conexión automática con la Suite</span>
                  <h4>Cómo se integra con tus áreas de gestión</h4>
                  <div class="side-connections">
                    @for (conn of sec.suiteConnections; track conn.moduleName) {
                      <div class="side-conn-item">
                        <span class="material-symbols-rounded">hub</span>
                        <div>
                          <strong>{{ conn.moduleName }}</strong>
                          <p>{{ conn.benefit }}</p>
                        </div>
                      </div>
                    }
                  </div>
                </div>
              </aside>
            </div>
          }

          <!-- Tarjeta final «¿Tu sector tiene una operación específica?» -->
          <div class="custom-sector-banner reveal delay-3">
            <div class="custom-sector-copy">
              <span class="custom-icon material-symbols-rounded">tune</span>
              <div>
                <h3>{{ customSector.title }}</h3>
                <p>{{ customSector.description }}</p>
              </div>
            </div>
            <button
              type="button"
              class="btn-navy-lg"
              (click)="openDemoModal('sector-nuevo', 'Otro sector (a la medida)', customSector.ctaLabel)"
            >
              {{ customSector.ctaLabel }}
              <span class="material-symbols-rounded">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

      <!-- ══════════════════════════════════════ -->
      <!-- SECCIÓN 4: NÚCLEO VERTICAL + SUITE -->
      <!-- ══════════════════════════════════════ -->
      <section class="section section-white" id="como-funciona">
        <div class="container">
          <div class="section-header reveal">
            <span class="section-badge navy">ARQUITECTURA MODULAR CONECTADA</span>
            <h2 class="reveal-heading">
              <span class="line-mask"><span>Núcleo Vertical + Suite Complementaria</span></span>
            </h2>
            <p>
              Primero ordenas el corazón operativo de tu sector. Luego conectas finanzas, marketing y proyectos sobre la misma información, sin volver a digitar nada.
            </p>
          </div>

          <!-- Ilustración editorial 3D de la arquitectura con Parallax -->
          <div class="arch-visual-stage reveal delay-1">
            <div class="arch-visual-frame parallax-media">
              <img
                src="/assets/images/actuaya-architecture-hub.jpg"
                alt="Arquitectura modular ActuaYa: núcleo vertical sectorial conectado con finanzas, marketing, proyectos y equipos"
                loading="lazy"
              />
            </div>
            <div class="arch-core-overlay">
              <span class="layer-step">CAPA 1 · EL CORAZÓN DE TU NEGOCIO</span>
              <h3>Módulo Sectorial (Diseñado exclusivamente para tu nicho)</h3>
              <p>
                Cada industria tiene reglas propias. Construimos módulos específicos para la operación real de cada nicho empresarial: órdenes de servicio, contratos, recepción de vehículos, obras, costos o entregas con evidencia.
              </p>
              <div class="layer-pills">
                <span>Flujos propios de tu nicho</span>
                <span>Operación en tiempo real</span>
                <span>App móvil para tu equipo</span>
                <span>Reportes y actas automáticas</span>
                <span>Trazabilidad de clientes y activos</span>
              </div>
            </div>
          </div>

          <!-- Conector bidireccional -->
          <div class="layer-connector reveal delay-1" aria-hidden="true">
            <div class="connector-line"></div>
            <div class="connector-pill">
              <span class="material-symbols-rounded">sync</span>
              <span>Sincronización en tiempo real · Cero doble digitación</span>
            </div>
            <div class="connector-line"></div>
          </div>

          <!-- Capa 2: Suite Complementaria con tarjetas Expandibles -->
          <div class="layer-suite reveal delay-2" id="modulos-complementarios">
            <div class="suite-head">
              <div>
                <span class="layer-step secondary">CAPA 2 · GESTIÓN EMPRESARIAL CONECTADA</span>
                <h3>Herramientas complementarias integradas a tu operación</h3>
                <p>Haz clic en cada módulo para expandir cómo se conecta con tu operación diaria.</p>
              </div>
            </div>

            <div class="suite-grid">
              @for (mod of complementaryModules; track mod.id) {
                <article
                  class="suite-card"
                  [class.is-expanded]="expandedSuiteId() === mod.id"
                  (click)="toggleSuiteExpand(mod.id)"
                  tabindex="0"
                  role="button"
                  [attr.aria-expanded]="expandedSuiteId() === mod.id"
                  (keydown.enter)="toggleSuiteExpand(mod.id)"
                  (keydown.space)="$event.preventDefault(); toggleSuiteExpand(mod.id)"
                >
                  <div class="suite-card-top">
                    <span class="suite-icon material-symbols-rounded">{{ mod.icon }}</span>
                    <span class="suite-tag">{{ mod.tag }}</span>
                  </div>
                  <h4>{{ mod.name }}</h4>
                  <p>{{ mod.description }}</p>

                  <div class="suite-expand-hint">
                    <span>{{ expandedSuiteId() === mod.id ? 'Ocultar detalle' : 'Ver capacidades' }}</span>
                    <span class="material-symbols-rounded">expand_more</span>
                  </div>

                  <div class="expand-box" [class.open]="expandedSuiteId() === mod.id">
                    <div class="expand-box-inner">
                      <ul class="suite-highlights">
                        @for (hl of mod.highlights; track hl) {
                          <li>{{ hl }}</li>
                        }
                      </ul>
                    </div>
                  </div>
                </article>
              }
            </div>
          </div>

          <!-- 3 Micro-flujos visuales concretos -->
          <div class="flows-block reveal delay-2">
            <h3 class="flows-title">Así se conectan en la práctica</h3>
            <div class="flows-grid">
              @for (flow of integrationFlows; track flow.id) {
                <div class="flow-card">
                  <div class="flow-node trigger">
                    <span class="material-symbols-rounded">{{ flow.triggerIcon }}</span>
                    <div>
                      <small>{{ flow.triggerArea }}</small>
                      <strong>{{ flow.triggerLabel }}</strong>
                    </div>
                  </div>
                  <div class="flow-arrow" aria-hidden="true">
                    <span class="material-symbols-rounded">arrow_forward</span>
                  </div>
                  <div class="flow-node result">
                    <span class="material-symbols-rounded">{{ flow.resultIcon }}</span>
                    <div>
                      <small>{{ flow.resultArea }}</small>
                      <strong>{{ flow.resultLabel }}</strong>
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </section>

      <!-- ══════════════════════════════════════ -->
      <!-- SECCIÓN 5: ANTES VS. CON ACTUAYA -->
      <!-- ══════════════════════════════════════ -->
      <section class="section section-porcelain" id="impacto">
        <div class="container">
          <div class="section-header reveal">
            <span class="section-badge orange">IMPACTO OPERATIVO TANGIBLE</span>
            <h2 class="reveal-heading">
              <span class="line-mask"><span>Antes vs. Con ActuaYa</span></span>
            </h2>
            <p>
              La diferencia entre perseguir información en chats o dirigir tu operación con datos trazables y rentabilidad clara.
            </p>
          </div>

          <div class="impact-layout reveal delay-1">
            <div class="impact-visual-card parallax-media">
              <img
                src="/assets/images/actuaya-ops-clarity.jpg"
                alt="Transformación de hojas sueltas y desorden en tarjetas operativas ordenadas con ActuaYa"
                loading="lazy"
              />
              <div class="impact-caption">
                <span class="impact-pill before">Excel + WhatsApp</span>
                <span class="material-symbols-rounded">arrow_forward</span>
                <span class="impact-pill after">Control en ActuaYa</span>
              </div>
            </div>

            <div class="compare-stack">
              <div class="compare-panel panel-before">
                <div class="panel-header">
                  <span class="panel-icon material-symbols-rounded">cancel</span>
                  <div>
                    <span class="panel-eyebrow">Operación tradicional</span>
                    <h3>Excel suelto + WhatsApp</h3>
                  </div>
                </div>
                <ul>
                  @for (row of beforeAfter; track row.traditional) {
                    <li>
                      <span class="material-symbols-rounded">close</span>
                      <span>{{ row.traditional }}</span>
                    </li>
                  }
                </ul>
              </div>

              <div class="compare-panel panel-after">
                <div class="panel-header">
                  <span class="panel-icon material-symbols-rounded">verified</span>
                  <div>
                    <span class="panel-eyebrow">Operación centralizada</span>
                    <h3>Con ActuaYa</h3>
                  </div>
                </div>
                <ul>
                  @for (row of beforeAfter; track row.actuaya) {
                    <li>
                      <span class="material-symbols-rounded">check_circle</span>
                      <span>{{ row.actuaya }}</span>
                    </li>
                  }
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ══════════════════════════════════════ -->
      <!-- SECCIÓN 6: MODALIDADES Y PLANES -->
      <!-- ══════════════════════════════════════ -->
      <section class="section section-white" id="planes">
        <div class="container">
          <div class="section-header reveal">
            <span class="section-badge navy">MODALIDADES DE IMPLEMENTACIÓN</span>
            <h2 class="reveal-heading">
              <span class="line-mask"><span>Empieza por tu operación y escala a tu ritmo.</span></span>
            </h2>
            <p>
              Sin licencias infladas ni módulos que nunca usas. Configuramos el alcance según el tamaño de tu equipo y tus procesos.
            </p>
          </div>

          <div class="plans-grid">
            @for (plan of plans; track plan.id; let idx = $index) {
              <article
                class="plan-card reveal"
                [class.recommended]="plan.recommended"
                [class.delay-1]="idx === 1"
                [class.delay-2]="idx === 2"
              >
                <div class="plan-top">
                  @if (plan.badge) {
                    <span class="plan-badge" [class.badge-rec]="plan.recommended">{{ plan.badge }}</span>
                  }
                  <h3>{{ plan.name }}</h3>
                  <p class="plan-subtitle">{{ plan.subtitle }}</p>
                </div>

                <div class="plan-pricing">
                  <strong>{{ plan.priceLabel }}</strong>
                  <span>{{ plan.priceNote }}</span>
                </div>

                <ul class="plan-features">
                  @for (feat of plan.features; track feat) {
                    <li>
                      <span class="material-symbols-rounded">check</span>
                      <span>{{ feat }}</span>
                    </li>
                  }
                </ul>

                <button
                  type="button"
                  [class]="plan.recommended ? 'btn-action-full' : 'btn-navy-outline-full'"
                  (click)="openPlanModal(plan)"
                >
                  {{ plan.ctaLabel }}
                  <span class="material-symbols-rounded">arrow_forward</span>
                </button>
              </article>
            }
          </div>
        </div>
      </section>

      <!-- ══════════════════════════════════════ -->
      <!-- SECCIÓN 7: PREGUNTAS FRECUENTES (EXPAND FLUIDO) -->
      <!-- ══════════════════════════════════════ -->
      <section class="section section-porcelain" id="faq">
        <div class="container faq-container">
          <div class="section-header reveal">
            <span class="section-badge orange">PREGUNTAS FRECUENTES</span>
            <h2 class="reveal-heading">
              <span class="line-mask"><span>Respuestas directas antes de empezar</span></span>
            </h2>
          </div>

          <div class="faq-list reveal delay-1">
            @for (item of faqs; track item.question; let idx = $index) {
              <div class="faq-item" [class.open]="openFaqIndex() === idx">
                <button
                  type="button"
                  class="faq-trigger"
                  [attr.aria-expanded]="openFaqIndex() === idx"
                  (click)="toggleFaq(idx)"
                >
                  <span>{{ item.question }}</span>
                  <span class="faq-chevron-wrap">
                    <span class="material-symbols-rounded faq-chevron">expand_more</span>
                  </span>
                </button>
                <div class="expand-box" [class.open]="openFaqIndex() === idx">
                  <div class="expand-box-inner">
                    <div class="faq-answer">
                      <p>{{ item.answer }}</p>
                    </div>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- ══════════════════════════════════════ -->
      <!-- SECCIÓN 8: CTA FINAL Y FOOTER -->
      <!-- ══════════════════════════════════════ -->
      <section class="closing">
        <div class="container">
          <div class="closing-card reveal">
            <div class="closing-glow" aria-hidden="true"></div>
            <span class="closing-eyebrow">DIAGNÓSTICO OPERATIVO GRATUITO</span>
            <h2>Ordena la operación de tu empresa con tecnología diseñada para tu sector.</h2>
            <p>
              Revisamos tus procesos, formatos actuales y oportunidades de control en una sesión práctica de 20 minutos —ya sea sobre un módulo activo o diseñando el vertical de tu nicho.
            </p>
            <div class="closing-actions">
              <button
                type="button"
                class="btn-action-xl"
                (click)="openDemoModal('demo', activeSector().name, 'Diagnóstico gratuito')"
              >
                Agendar diagnóstico gratuito
                <span class="material-symbols-rounded">arrow_forward</span>
              </button>
              <a
                class="btn-glass-xl"
                [href]="advisorWhatsAppUrl"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span class="material-symbols-rounded">chat</span>
                Hablar con un asesor
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer class="landing-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a class="footer-logo" href="#inicio" (click)="scrollTo($event, 'inicio')">
                <img class="footer-logo-img" [src]="logoWhite" alt="ActuaYa" />
              </a>
              <p>
                Plataforma tecnológica modular especializada por sectores empresariales. Operación en campo conectada con finanzas, marketing y proyectos.
              </p>
            </div>

            <div class="footer-links-col">
              <h4>Navegación</h4>
              <ul>
                <li><a href="#sectores" (click)="scrollTo($event, 'sectores')">Sectores</a></li>
                <li><a href="#como-funciona" (click)="scrollTo($event, 'como-funciona')">Cómo funciona</a></li>
                <li><a href="#modulos-complementarios" (click)="scrollTo($event, 'modulos-complementarios')">Módulos complementarios</a></li>
                <li><a href="#planes" (click)="scrollTo($event, 'planes')">Planes</a></li>
                <li><a href="#faq" (click)="scrollTo($event, 'faq')">Preguntas frecuentes</a></li>
              </ul>
            </div>

            <div class="footer-links-col">
              <h4>Plataforma</h4>
              <ul>
                <li><a routerLink="/sectores/climatizacion-y-mantenimiento">Mantenimiento y Climatización</a></li>
                <li><a routerLink="/sectores/restaurantes-y-gastronomia">Restaurantes y Gastronomía</a></li>
                <li><a routerLink="/sectores/comercio-y-retail">Comercio y Retail</a></li>
                <li><a routerLink="/login">Iniciar sesión</a></li>
                <li><a routerLink="/welcome">Crear cuenta</a></li>
              </ul>
            </div>

            <div class="footer-links-col">
              <h4>Contacto</h4>
              <ul>
                <li class="footer-info">
                  <span class="material-symbols-rounded">location_on</span>
                  <span>{{ contact.location }}</span>
                </li>
                <li>
                  <a class="footer-contact-link" [href]="advisorWhatsAppUrl" target="_blank" rel="noopener noreferrer">
                    <span class="material-symbols-rounded">chat</span>
                    <span>WhatsApp: {{ contact.whatsappDisplay }}</span>
                  </a>
                </li>
                <li>
                  <a class="footer-contact-link" [href]="'mailto:' + contact.email">
                    <span class="material-symbols-rounded">mail</span>
                    <span>{{ contact.email }}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <p>© 2026 ActuaYa. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      <!-- Modal de solicitud de demo / piloto / nuevo sector -->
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
export class HomeComponent implements AfterViewInit, OnDestroy {
  readonly logoFull = LOGO_FULL;
  readonly logoWhite = LOGO_WHITE;

  readonly sectors = SECTORS_DATA;
  readonly customSector = CUSTOM_SECTOR_CARD;
  readonly complementaryModules = COMPLEMENTARY_MODULES;
  readonly integrationFlows = INTEGRATION_FLOWS;
  readonly beforeAfter = BEFORE_AFTER_DATA;
  readonly plans = PLANS_DATA;
  readonly faqs = FAQ_DATA;
  readonly contact = CONTACT_CONFIG;
  readonly advisorWhatsAppUrl = buildWhatsAppUrl(CONTACT_CONFIG.defaultAdvisorMessage);

  private el = inject(ElementRef);
  private zone = inject(NgZone);
  private observer: IntersectionObserver | null = null;
  private scrollListener: (() => void) | null = null;
  private rafId: number | null = null;

  /** Estado reactivo */
  isScrolled = signal(false);
  mobileMenuOpen = signal(false);
  heroVisualMode = signal<'board' | 'scene'>('board');
  heroPreviewSlug = signal<string>(SECTORS_DATA[0].slug);
  activeSectorSlug = signal<string>(SECTORS_DATA[0].slug);
  expandedSuiteId = signal<string | null>('finanzas');
  openFaqIndex = signal<number | null>(0);

  /** Estado del modal de demo */
  demoModalOpen = signal(false);
  demoModalIntent = signal<DemoModalIntent>('demo');
  demoModalSector = signal<string>(SECTORS_DATA[0].name);
  demoModalContext = signal<string>('');

  readonly activeSector = computed<SectorConfig>(() => {
    return this.sectors.find((s) => s.slug === this.activeSectorSlug()) ?? this.sectors[0];
  });

  selectSector(slug: string): void {
    this.activeSectorSlug.set(slug);
  }

  onHeroSectorChange(slug: string): void {
    this.heroPreviewSlug.set(slug);
    this.activeSectorSlug.set(slug);
  }

  toggleSuiteExpand(id: string): void {
    this.expandedSuiteId.set(this.expandedSuiteId() === id ? null : id);
  }

  toggleFaq(index: number): void {
    this.openFaqIndex.set(this.openFaqIndex() === index ? null : index);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  scrollTo(event: Event, targetId: string): void {
    event.preventDefault();
    this.closeMobileMenu();
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  openDemoModal(intent: DemoModalIntent, sectorName?: string, contextLabel = ''): void {
    this.demoModalIntent.set(intent);
    this.demoModalSector.set(sectorName ?? this.activeSector().name);
    this.demoModalContext.set(contextLabel);
    this.demoModalOpen.set(true);
  }

  openPlanModal(plan: PlanConfig): void {
    this.openDemoModal('plan', this.activeSector().name, plan.name);
  }

  ngAfterViewInit(): void {
    this.initScrollReveal();
    this.initParallaxScroll();
  }

  private initScrollReveal(): void {
    const targets = this.el.nativeElement.querySelectorAll(
      '.reveal, .reveal-left, .reveal-right, .reveal-heading'
    );

    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((el: Element) => el.classList.add('revealed'));
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add('revealed');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -28px 0px' }
    );

    targets.forEach((el: Element) => this.observer?.observe(el));
  }

  private initParallaxScroll(): void {
    if (typeof window === 'undefined') return;
    const hostEl = this.el.nativeElement.querySelector('.landing') as HTMLElement | null;
    if (!hostEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.zone.runOutsideAngular(() => {
      const update = () => {
        this.rafId = null;
        const y = window.scrollY || 0;
        const scrolledNow = y > 24;
        if (scrolledNow !== this.isScrolled()) {
          this.zone.run(() => this.isScrolled.set(scrolledNow));
        }
        if (!prefersReduced) {
          hostEl.style.setProperty('--scroll-y', `${Math.min(y, 2400)}`);
        }
      };

      const onScroll = () => {
        if (this.rafId === null) {
          this.rafId = window.requestAnimationFrame(update);
        }
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      this.scrollListener = () => window.removeEventListener('scroll', onScroll);
      update();
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.scrollListener?.();
    if (this.rafId !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(this.rafId);
    }
  }
}
