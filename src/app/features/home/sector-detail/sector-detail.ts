import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LOGO_FULL, LOGO_WHITE } from '../../../core/constants/logo.constants';
import { SeoService } from '../../../core/services/seo.service';
import {
  CONTACT_CONFIG,
  HEADER_NAV,
  IMPLEMENTATION_STEPS,
  SECTORS_DATA,
  SectorConfig,
  buildWhatsAppUrl,
  getSectorBySlug,
} from '../data/landing-content.data';
import { HeroPreviewComponent } from '../components/hero-preview/hero-preview';
import { B2bLeadFormComponent } from '../components/b2b-lead-form/b2b-lead-form';

@Component({
  selector: 'um-sector-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, HeroPreviewComponent, B2bLeadFormComponent],
  template: `
    <div class="sector-page">
      <!-- Header B2B consistente -->
      <nav class="nav" aria-label="Navegación del sector">
        <div class="nav-inner">
          <a class="nav-logo" routerLink="/">
            <img class="nav-logo-img" [src]="logoFull" alt="ActuaYa" />
          </a>

          <div class="nav-links">
            <a routerLink="/" fragment="sectores">Todos los sectores</a>
            <a href="#problemas" (click)="scrollTo($event, 'problemas')">Problemas que resuelve</a>
            <a href="#escritorio-movil" (click)="scrollTo($event, 'escritorio-movil')">Escritorio + Móvil</a>
            <a href="#suite-conectada" (click)="scrollTo($event, 'suite-conectada')">Gestión integrada</a>
          </div>

          <div class="nav-actions">
            <a class="btn-nav-client" [routerLink]="headerNav.clientAccessRoute">
              {{ headerNav.clientAccessLabel }}
            </a>
            <a href="#agendar-sector" class="btn-nav-cta" (click)="scrollTo($event, 'agendar-sector')">
              Solicitar demo
            </a>
          </div>
        </div>
      </nav>

      @if (sector(); as sec) {
        <!-- Hero Sectorial Consultivo -->
        <header class="sector-hero">
          <div class="container">
            <div class="top-utility-bar">
              <a class="back-link" routerLink="/" fragment="sectores">
                <span class="material-symbols-rounded">arrow_back</span>
                <span>Volver al selector de sectores</span>
              </a>

              <div class="sales-share-actions">
                <button type="button" class="btn-copy-url" (click)="copySectorUrl(sec)">
                  <span class="material-symbols-rounded">
                    {{ copied() ? 'check' : 'content_copy' }}
                  </span>
                  <span>{{ copied() ? 'Enlace copiado' : 'Copiar enlace de este sector' }}</span>
                </button>
                <a class="btn-exec-pdf" [routerLink]="['/resumen-ejecutivo', sec.slug]">
                  <span class="material-symbols-rounded">description</span>
                  <span>Resumen ejecutivo (1 pág.)</span>
                </a>
              </div>
            </div>

            <div class="hero-grid">
              <div class="hero-copy">
                <div class="status-row">
                  <span class="status-badge" [class]="'status-' + sec.status">
                    {{ sec.statusLabel }}
                  </span>
                  <span class="sector-tag">Módulo B2B · {{ sec.shortName }}</span>
                </div>

                <h1>{{ sec.name }}</h1>
                <p class="hero-lead">{{ sec.headline }}</p>
                <p class="hero-sublead">{{ sec.subheadline }}</p>
                <p class="hero-focus"><strong>Dirigido a:</strong> {{ sec.focus }}</p>

                <div class="hero-actions">
                  <a
                    href="#agendar-sector"
                    class="btn-primary"
                    (click)="scrollTo($event, 'agendar-sector')"
                  >
                    <span>Agendar demo para {{ sec.shortName }}</span>
                    <span class="material-symbols-rounded">arrow_forward</span>
                  </a>
                  <a
                    class="btn-outline"
                    [href]="whatsappUrl(sec)"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span class="material-symbols-rounded">chat</span>
                    <span>Conversar por WhatsApp</span>
                  </a>
                </div>
              </div>

              <div class="hero-visual">
                <um-hero-preview [selectedSlug]="sec.slug" [showSelector]="false" />
              </div>
            </div>
          </div>
        </header>

        <!-- 1. Problemas concretos que resuelve -->
        <section class="section section-white" id="problemas">
          <div class="container">
            <div class="problem-banner">
              <span class="material-symbols-rounded">report_problem</span>
              <div>
                <span class="eyebrow">El cuello de botella que eliminas</span>
                <p>{{ sec.operationalProblem }}</p>
              </div>
            </div>

            <div class="section-head">
              <span class="section-badge"> IMPACTO OPERATIVO EN {{ sec.shortName | uppercase }} </span>
              <h2>Problemas concretos que resuelve en el día a día</h2>
            </div>

            <div class="problems-grid">
              @for (prob of sec.solvedProblems; track prob.title; let idx = $index) {
                <article class="problem-card">
                  <span class="prob-num">0{{ idx + 1 }}</span>
                  <h3>{{ prob.title }}</h3>
                  <p>{{ prob.detail }}</p>
                </article>
              }
            </div>
          </div>
        </section>

        <!-- 2. Flujo paso a paso "Escritorio + Móvil" propio del sector -->
        <section class="section section-porcelain" id="escritorio-movil">
          <div class="container">
            <div class="section-head">
              <span class="section-badge orange">PLANIFICA EN ESCRITORIO · EJECUTA EN MÓVIL</span>
              <h2>Cómo fluye la operación de {{ sec.shortName }} en tiempo real</h2>
              <p>
                Coordinación y terreno trabajan conectados sobre una misma plataforma, sin transcribir chats ni hojas sueltas.
              </p>
            </div>

            <div class="flow-steps-grid">
              @for (step of sec.desktopMobileFlow; track step.phase; let idx = $index) {
                <article class="flow-step-card">
                  <div class="flow-step-top">
                    <span class="flow-phase-pill">Paso {{ idx + 1 }} · {{ step.phase }}</span>
                    <span class="material-symbols-rounded">{{ step.icon }}</span>
                  </div>
                  <h3>{{ step.title }}</h3>
                  <p>{{ step.detail }}</p>
                </article>
              }
            </div>

            <div class="sector-illustration-banner">
              <img [src]="sec.illustration" [alt]="sec.illustrationAlt" loading="lazy" />
              <div class="banner-copy">
                <span class="banner-kicker">ALCANCE FUNCIONAL DEL MÓDULO</span>
                <h3>Capacidades clave configuradas para tu equipo</h3>
                <ul>
                  @for (feat of sec.features; track feat) {
                    <li>
                      <span class="material-symbols-rounded">check_circle</span>
                      <span>{{ feat }}</span>
                    </li>
                  }
                </ul>
              </div>
            </div>
          </div>
        </section>

        <!-- 3. Módulos transversales conectados -->
        <section class="section section-white" id="suite-conectada">
          <div class="container">
            <div class="section-head">
              <span class="section-badge">GESTIÓN EMPRESARIAL TRANSVERSAL</span>
              <h2>Qué áreas administrativas se conectan automáticamente</h2>
              <p>
                Cada registro operativo alimenta el control comercial, de proyectos y financiero sin doble digitación.
              </p>
            </div>

            <div class="connections-grid">
              @for (conn of sec.suiteConnections; track conn.moduleName) {
                <div class="connection-card">
                  <div class="conn-head">
                    <span class="material-symbols-rounded">hub</span>
                    <h3>{{ conn.moduleName }}</h3>
                  </div>
                  <p>{{ conn.benefit }}</p>
                </div>
              }
            </div>

            <!-- Resumen de implementación acompañada -->
            <div class="impl-mini-strip">
              <div class="impl-mini-title">
                <strong>Puesta en marcha acompañada en 4 etapas:</strong>
                <span>No te dejamos solo configurando el sistema.</span>
              </div>
              <div class="impl-mini-steps">
                @for (st of implementationSteps; track st.number) {
                  <div class="mini-step">
                    <span class="num">{{ st.number }}</span>
                    <strong>{{ st.title }}</strong>
                  </div>
                }
              </div>
            </div>
          </div>
        </section>

        <!-- 4. Cierre Consultivo Preconfigurado con el Sector -->
        <section class="closing-sector" id="agendar-sector">
          <div class="container closing-grid">
            <div class="closing-copy">
              <span class="closing-kicker">DEMO CONSULTIVA · {{ sec.shortName | uppercase }}</span>
              <h2>Evaluemos cómo opera hoy tu empresa y cómo adaptamos ActuaYa.</h2>
              <p>
                En una sesión de 25 minutos revisamos tu flujo actual, tus archivos en Excel y te mostramos la sincronía escritorio + móvil aplicada a <strong>{{ sec.shortName }}</strong>.
              </p>

              <div class="closing-quick-links">
                <a
                  class="btn-wa-light"
                  [href]="whatsappUrl(sec)"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span class="material-symbols-rounded">chat</span>
                  <span>WhatsApp directo ({{ contact.whatsappDisplay }})</span>
                </a>
                <a class="btn-pdf-light" [routerLink]="['/resumen-ejecutivo', sec.slug]">
                  <span class="material-symbols-rounded">picture_as_pdf</span>
                  <span>Ficha ejecutiva de 1 página</span>
                </a>
              </div>
            </div>

            <div>
              <um-b2b-lead-form [selectedSectorName]="sec.shortName" />
            </div>
          </div>
        </section>

        <!-- Navegación a otros sectores -->
        <section class="section section-porcelain">
          <div class="container">
            <div class="section-head compact">
              <h2>Explora otros sectores configurables en ActuaYa</h2>
            </div>
            <div class="other-sectors">
              @for (other of otherSectors(sec.slug); track other.slug) {
                <a class="other-card" [routerLink]="['/sectores', other.slug]">
                  <span class="material-symbols-rounded other-icon">{{ other.icon }}</span>
                  <div>
                    <strong>{{ other.shortName }}</strong>
                    <span>{{ other.statusLabel }}</span>
                  </div>
                </a>
              }
            </div>
          </div>
        </section>
      }

      <!-- Footer B2B limpio -->
      <footer class="footer">
        <div class="container footer-inner">
          <a routerLink="/" class="footer-logo">
            <img [src]="logoWhite" alt="ActuaYa" />
          </a>
          <div class="footer-meta">
            <span>{{ contact.location }}</span>
            <span>·</span>
            <a [href]="'mailto:' + contact.email">{{ contact.email }}</a>
            <span>·</span>
            <a [href]="advisorWhatsAppUrl" target="_blank" rel="noopener noreferrer">
              {{ contact.whatsappDisplay }}
            </a>
          </div>
          <div class="footer-links">
            <a routerLink="/">Inicio</a>
            <a routerLink="/resumen-ejecutivo">Resumen ejecutivo</a>
            <a [routerLink]="headerNav.clientAccessRoute">{{ headerNav.clientAccessLabel }}</a>
          </div>
        </div>
      </footer>
    </div>
  `,
  styleUrl: 'sector-detail.scss',
})
export class SectorDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);

  readonly logoFull = LOGO_FULL;
  readonly logoWhite = LOGO_WHITE;
  readonly headerNav = HEADER_NAV;
  readonly sectors = SECTORS_DATA;
  readonly implementationSteps = IMPLEMENTATION_STEPS;
  readonly contact = CONTACT_CONFIG;
  readonly advisorWhatsAppUrl = buildWhatsAppUrl(CONTACT_CONFIG.defaultAdvisorMessage);

  readonly sector = signal<SectorConfig | undefined>(undefined);
  readonly copied = signal(false);

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      const found = getSectorBySlug(slug);
      if (!found) {
        this.router.navigate(['/']);
        return;
      }
      this.sector.set(found);
      this.copied.set(false);

      this.seo.update({
        title: found.seoTitle,
        description: found.seoDescription,
        ogTitle: `${found.shortName} — Planifica en el escritorio, ejecuta en el móvil | ActuaYa`,
        ogDescription: found.seoDescription,
        canonicalUrl: `${CONTACT_CONFIG.domain}/sectores/${found.slug}`,
      });
    });
  }

  otherSectors(currentSlug: string): SectorConfig[] {
    return this.sectors.filter((s) => s.slug !== currentSlug);
  }

  whatsappUrl(sec: SectorConfig): string {
    return buildWhatsAppUrl(sec.whatsappMessage);
  }

  copySectorUrl(sec: SectorConfig): void {
    const url = `${CONTACT_CONFIG.domain}/sectores/${sec.slug}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        this.copied.set(true);
        setTimeout(() => this.copied.set(false), 2400);
      });
    }
  }

  scrollTo(event: Event, id: string): void {
    event.preventDefault();
    if (typeof document !== 'undefined') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
