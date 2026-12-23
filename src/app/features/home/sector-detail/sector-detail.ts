import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { LOGO_FULL, LOGO_WHITE } from '../../../core/constants/logo.constants';
import {
  SECTORS_DATA,
  SectorConfig,
  CONTACT_CONFIG,
  BEFORE_AFTER_DATA,
  buildWhatsAppUrl,
  getSectorBySlug,
} from '../data/sectors.data';
import { HeroPreviewComponent } from '../components/hero-preview/hero-preview';
import { DemoModalComponent, DemoModalIntent } from '../components/demo-modal/demo-modal';

@Component({
  selector: 'um-sector-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, HeroPreviewComponent, DemoModalComponent],
  template: `
    <div class="sector-page">
      <!-- Navbar consistente -->
      <nav class="nav">
        <div class="nav-inner">
          <a class="nav-logo" routerLink="/">
            <img class="nav-logo-img" [src]="logoFull" alt="ActuaYa" />
          </a>

          <div class="nav-links">
            <a routerLink="/" fragment="sectores">Todos los sectores</a>
            <a href="#capacidades">Qué resuelve</a>
            <a href="#suite-conectada">Suite conectada</a>
            <a routerLink="/" fragment="planes">Planes</a>
          </div>

          <div class="nav-actions">
            <a class="btn-nav-login" routerLink="/login">Iniciar sesión</a>
            <button type="button" class="btn-nav-cta" (click)="openDemo('piloto')">
              Solicitar demo
            </button>
          </div>
        </div>
      </nav>

      @if (sector(); as sec) {
        <!-- Hero Sectorial -->
        <header class="sector-hero">
          <div class="container hero-grid">
            <div class="hero-copy">
              <a class="back-link" routerLink="/" fragment="sectores">
                <span class="material-symbols-rounded">arrow_back</span>
                Volver a sectores
              </a>

              <div class="status-row">
                <span class="status-badge" [class]="'status-' + sec.status">
                  {{ sec.statusLabel }}
                </span>
                <span class="sector-focus-tag">{{ sec.shortName }}</span>
              </div>

              <h1>{{ sec.name }}</h1>
              <p class="hero-lead">{{ sec.headline }}</p>
              <p class="hero-focus"><strong>Enfoque:</strong> {{ sec.focus }}</p>

              <div class="hero-actions">
                <button type="button" class="btn-primary" (click)="openDemo(sec.status === 'disponible' ? 'piloto' : 'demo')">
                  {{ sec.status === 'disponible' ? 'Postular al Piloto' : sec.ctaPrimary }}
                  <span class="material-symbols-rounded">arrow_forward</span>
                </button>
                <a class="btn-outline" [href]="whatsappUrl(sec)" target="_blank" rel="noopener noreferrer">
                  <span class="material-symbols-rounded">chat</span>
                  Hablar por WhatsApp
                </a>
              </div>
            </div>

            <div class="hero-visual">
              <um-hero-preview [selectedSlug]="sec.slug" [showSelector]="false" />
            </div>
          </div>
        </header>

        <!-- Problema operativo + Qué resuelve -->
        <section class="section" id="capacidades">
          <div class="container">
            <div class="problem-banner">
              <span class="material-symbols-rounded">warning_amber</span>
              <div>
                <span class="eyebrow">El problema operativo que eliminas</span>
                <p>{{ sec.operationalProblem }}</p>
              </div>
            </div>

            <div class="section-head">
              <span class="section-badge">MÓDULO VERTICAL</span>
              <h2>Qué resuelve en la operación diaria</h2>
            </div>

            <div class="features-grid">
              @for (feat of sec.features; track feat; let idx = $index) {
                <div class="feature-card">
                  <span class="feature-num">0{{ idx + 1 }}</span>
                  <p>{{ feat }}</p>
                </div>
              }
            </div>
          </div>
        </section>

        <!-- Conexión con la Suite Complementaria -->
        <section class="section section-mint" id="suite-conectada">
          <div class="container">
            <div class="section-head">
              <span class="section-badge purple">SUITE COMPLEMENTARIA INTEGRADA</span>
              <h2>Cómo se conecta con el resto de tu empresa</h2>
              <p>
                Tu operación alimenta automáticamente finanzas, seguimiento comercial y proyectos sin doble digitación.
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
          </div>
        </section>

        <!-- Impacto rápido (Solo en HVAC/R o general) -->
        <section class="section">
          <div class="container">
            <div class="section-head">
              <span class="section-badge">ANTES VS. CON ACTUAYA</span>
              <h2>Del desorden en chats a operación trazable</h2>
            </div>

            <div class="compare-grid">
              <div class="compare-col traditional">
                <h3>Operación tradicional (Excel + WhatsApp)</h3>
                <ul>
                  @for (row of beforeAfter; track row.traditional) {
                    <li>
                      <span class="material-symbols-rounded">close</span>
                      <span>{{ row.traditional }}</span>
                    </li>
                  }
                </ul>
              </div>
              <div class="compare-col actuaya">
                <h3>Operación con ActuaYa</h3>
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
        </section>

        <!-- Otros sectores -->
        <section class="section section-mint">
          <div class="container">
            <div class="section-head">
              <span class="section-badge">CATÁLOGO MULTI-SECTOR</span>
              <h2>Explora otros verticales en ActuaYa</h2>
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

        <!-- CTA Final -->
        <section class="closing">
          <div class="container closing-box">
            <h2>Pon en marcha {{ sec.shortName }} en tu empresa</h2>
            <p>
              Revisamos tus formatos actuales, tus Excels y el flujo de tu equipo en un diagnóstico gratuito de 20 minutos.
            </p>
            <div class="closing-actions">
              <button type="button" class="btn-primary" (click)="openDemo(sec.status === 'disponible' ? 'piloto' : 'demo')">
                Agendar diagnóstico gratuito
                <span class="material-symbols-rounded">arrow_forward</span>
              </button>
              <a class="btn-outline" [href]="whatsappUrl(sec)" target="_blank" rel="noopener noreferrer">
                Hablar con un asesor ({{ contact.whatsappDisplay }})
              </a>
            </div>
          </div>
        </section>
      }

      <!-- Footer -->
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
            <a [href]="advisorWhatsAppUrl" target="_blank" rel="noopener noreferrer">{{ contact.whatsappDisplay }}</a>
          </div>
          <div class="footer-links">
            <a routerLink="/">Inicio</a>
            <a routerLink="/login">Iniciar sesión</a>
            <a routerLink="/welcome">Crear cuenta</a>
          </div>
        </div>
      </footer>

      <um-demo-modal
        [open]="modalOpen()"
        [intent]="modalIntent()"
        [preselectedSector]="sector()?.name || sectors[0].name"
        [contextLabel]="sector()?.name || ''"
        (closed)="modalOpen.set(false)"
      />
    </div>
  `,
  styleUrl: 'sector-detail.scss',
})
export class SectorDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private title = inject(Title);
  private meta = inject(Meta);

  readonly logoFull = LOGO_FULL;
  readonly logoWhite = LOGO_WHITE;
  readonly sectors = SECTORS_DATA;
  readonly contact = CONTACT_CONFIG;
  readonly beforeAfter = BEFORE_AFTER_DATA;
  readonly advisorWhatsAppUrl = buildWhatsAppUrl(CONTACT_CONFIG.defaultAdvisorMessage);

  sector = signal<SectorConfig | undefined>(undefined);
  modalOpen = signal(false);
  modalIntent = signal<DemoModalIntent>('demo');

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      const found = getSectorBySlug(slug);
      if (!found) {
        this.router.navigate(['/']);
        return;
      }
      this.sector.set(found);
      this.title.setTitle(`${found.shortName} | ActuaYa — Software operativo por sector`);
      this.meta.updateTag({
        name: 'description',
        content: `${found.name}: ${found.headline}`,
      });
    });
  }

  otherSectors(currentSlug: string): SectorConfig[] {
    return this.sectors.filter((s) => s.slug !== currentSlug);
  }

  whatsappUrl(sec: SectorConfig): string {
    return buildWhatsAppUrl(sec.whatsappMessage);
  }

  openDemo(intent: DemoModalIntent): void {
    this.modalIntent.set(intent);
    this.modalOpen.set(true);
  }
}
