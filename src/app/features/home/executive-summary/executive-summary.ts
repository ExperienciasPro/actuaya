import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LOGO_FULL } from '../../../core/constants/logo.constants';
import { SeoService } from '../../../core/services/seo.service';
import {
  ARCHITECTURE_LAYERS,
  CONTACT_CONFIG,
  EXECUTIVE_SUMMARY_META,
  IMPLEMENTATION_STEPS,
  SECTORS_DATA,
  SectorConfig,
  buildWhatsAppUrl,
  getSectorBySlug,
} from '../data/landing-content.data';

@Component({
  selector: 'um-executive-summary',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="exec-page">
      <!-- Barra superior interactiva (oculta al imprimir / guardar PDF) -->
      <header class="exec-toolbar no-print">
        <div class="toolbar-inner">
          <a
            class="back-btn"
            [routerLink]="activeSector() ? ['/sectores', activeSector()!.slug] : ['/']"
          >
            <span class="material-symbols-rounded">arrow_back</span>
            <span>{{ activeSector() ? 'Volver al sector' : 'Volver al inicio' }}</span>
          </a>

          <div class="toolbar-sector-filter">
            <label for="exec-sector-select">Enfoque de la ficha:</label>
            <select
              id="exec-sector-select"
              [value]="activeSector()?.slug || ''"
              (change)="onSectorChange($event)"
            >
              <option value="">Visión General B2B (Todos los sectores)</option>
              @for (sec of sectors; track sec.slug) {
                <option [value]="sec.slug">{{ sec.shortName }}</option>
              }
            </select>
          </div>

          <div class="toolbar-actions">
            <button type="button" class="btn-tool-outline" (click)="copyShareLink()">
              <span class="material-symbols-rounded">{{ copied() ? 'check' : 'link' }}</span>
              <span>{{ copied() ? 'Enlace copiado' : 'Copiar enlace para socios' }}</span>
            </button>
            <button type="button" class="btn-tool-print" (click)="printSheet()">
              <span class="material-symbols-rounded">print</span>
              <span>Guardar PDF / Imprimir (1 pág.)</span>
            </button>
          </div>
        </div>
      </header>

      <!-- Hoja Ejecutiva A4 / Carta calibrada a 1 sola página -->
      <main class="exec-sheet" aria-label="Ficha ejecutiva ActuaYa de una página">
        <!-- Encabezado institucional -->
        <div class="sheet-header">
          <div class="brand-col">
            <img class="sheet-logo" [src]="logoFull" alt="ActuaYa" />
            <span class="doc-kicker">{{ meta.documentLabel }}</span>
          </div>
          <div class="header-meta">
            <strong>{{ activeSector() ? activeSector()!.name : 'Plataforma Operativa B2B por Sector' }}</strong>
            <span>{{ meta.tagline }}</span>
            <span class="url-ref">{{ shareUrlDisplay() }}</span>
          </div>
        </div>

        <!-- 1. Propuesta de Valor / Problema que Resuelve -->
        <section class="sheet-box highlight-box">
          <div class="box-grid-2">
            <div>
              <h2>Propuesta de valor operativa</h2>
              <p>
                @if (activeSector(); as sec) {
                  <strong>{{ sec.headline }}</strong> {{ sec.subheadline }}
                } @else {
                  {{ meta.overview }}
                }
              </p>
            </div>
            <div class="pain-col">
              <h2>Problema operativo que elimina</h2>
              <p>
                @if (activeSector(); as sec) {
                  {{ sec.operationalProblem }}
                } @else {
                  Elimina las hojas de cálculo duplicadas, la pérdida de trazabilidad en chats de WhatsApp, los reportes manuales tardíos y la falta de visibilidad gerencial en tiempo real.
                }
              </p>
            </div>
          </div>
        </section>

        <!-- 2. Arquitectura en 3 Capas -->
        <section class="sheet-section">
          <h2 class="sec-title">1. Arquitectura de Solución en 3 Capas</h2>
          <div class="layers-row">
            @for (layer of layers; track layer.layerNumber) {
              <div class="layer-mini">
                <div class="layer-mini-head">
                  <span class="layer-tag">{{ layer.layerNumber }}</span>
                  <strong>{{ layer.title }}</strong>
                </div>
                <p>{{ layer.description }}</p>
              </div>
            }
          </div>
        </section>

        <!-- 3. Sincronía Escritorio + Móvil -->
        <section class="sheet-section">
          <h2 class="sec-title">
            2. Flujo Operativo Sincronizado (Escritorio + Móvil)
            @if (activeSector(); as sec) {
              <span>· {{ sec.shortName }}</span>
            }
          </h2>

          <div class="flow-row">
            @for (step of activeFlow(); track step.phase) {
              <div class="flow-mini">
                <span class="flow-phase">{{ step.phase }}</span>
                <strong>{{ step.title }}</strong>
                <p>{{ step.detail }}</p>
              </div>
            }
          </div>
        </section>

        <!-- 4. Alcance Funcional + Proceso de Implementación en 4 Pasos -->
        <section class="sheet-split">
          <div class="split-col">
            <h2 class="sec-title">3. Capacidades Clave Incluidas</h2>
            <ul class="compact-list">
              @for (item of activeCapabilities(); track item) {
                <li>{{ item }}</li>
              }
            </ul>
          </div>

          <div class="split-col">
            <h2 class="sec-title">4. Implementación Acompañada (4 Pasos)</h2>
            <ol class="steps-compact">
              @for (st of implementationSteps; track st.number) {
                <li>
                  <strong>{{ st.number }}. {{ st.title }}:</strong>
                  <span>{{ st.description }}</span>
                </li>
              }
            </ol>
          </div>
        </section>

        <!-- Pie de página ejecutivo / Siguiente paso comercial -->
        <footer class="sheet-footer">
          <div class="next-step">
            <strong>{{ meta.nextStepTitle }}:</strong>
            <span>{{ meta.nextStepDetail }}</span>
          </div>
          <div class="contact-strip">
            <span><strong>WhatsApp Comercial:</strong> {{ contact.whatsappDisplay }}</span>
            <span><strong>Correo:</strong> {{ contact.email }}</span>
            <span><strong>Web:</strong> actuaya.co</span>
            <span>{{ contact.location }}</span>
          </div>
        </footer>
      </main>

      <!-- Barra inferior móvil de acción rápida (no se imprime) -->
      <div class="exec-bottom-cta no-print">
        <a [href]="whatsAppUrl()" target="_blank" rel="noopener noreferrer" class="btn-wa-exec">
          Agendar demostración con un consultor ({{ contact.whatsappDisplay }})
        </a>
      </div>
    </div>
  `,
  styleUrl: 'executive-summary.scss',
})
export class ExecutiveSummaryComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);

  readonly logoFull = LOGO_FULL;
  readonly sectors = SECTORS_DATA;
  readonly layers = ARCHITECTURE_LAYERS;
  readonly implementationSteps = IMPLEMENTATION_STEPS;
  readonly contact = CONTACT_CONFIG;
  readonly meta = EXECUTIVE_SUMMARY_META;

  readonly activeSector = signal<SectorConfig | undefined>(undefined);
  readonly copied = signal(false);

  readonly shareUrlDisplay = computed(() => {
    const sec = this.activeSector();
    return sec ? `actuaya.co/sectores/${sec.slug}` : 'actuaya.co';
  });

  readonly activeFlow = computed(() => {
    const sec = this.activeSector();
    if (sec) return sec.desktopMobileFlow;
    return [
      {
        phase: 'Escritorio' as const,
        icon: 'desktop_windows',
        title: '1. Planeación y asignación en oficina',
        detail:
          'Coordinación programa órdenes, turnos, inventario o contratos con prioridades y responsables definidos.',
      },
      {
        phase: 'Móvil' as const,
        icon: 'smartphone',
        title: '2. Ejecución guiada en terreno o salón',
        detail:
          'El equipo registra avances, fotos, checklists, ventas o firmas en el celular sin reprocesos.',
      },
      {
        phase: 'Gerencia' as const,
        icon: 'monitoring',
        title: '3. Control gerencial y finanzas al día',
        detail:
          'Dirección visualiza cumplimiento, documentos PDF, costos e indicadores en tiempo real.',
      },
    ];
  });

  readonly activeCapabilities = computed(() => {
    const sec = this.activeSector();
    if (sec) {
      return sec.features.slice(0, 5);
    }
    return [
      'Módulo operativo configurado según las reglas y formatos de tu sector.',
      'Consola administrativa en escritorio + operación móvil para terreno o servicio.',
      'Módulos transversales integrados: Comercial / CRM, Proyectos, Finanzas y Seguimiento.',
      'Migración asistida desde tus archivos actuales de Excel.',
      'Capacitación práctica por rol y soporte cercano en español.',
    ];
  });

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      const found = getSectorBySlug(slug);
      this.activeSector.set(found);

      const title = found
        ? `Resumen Ejecutivo: ${found.shortName} | ActuaYa B2B`
        : 'Resumen Ejecutivo B2B (1 Página) | ActuaYa';
      const canonical = found
        ? `${CONTACT_CONFIG.domain}/resumen-ejecutivo/${found.slug}`
        : `${CONTACT_CONFIG.domain}/resumen-ejecutivo`;

      this.seo.update({
        title,
        description: found ? found.seoDescription : EXECUTIVE_SUMMARY_META.overview,
        canonicalUrl: canonical,
      });
    });
  }

  onSectorChange(event: Event): void {
    const val = (event.target as HTMLSelectElement).value;
    if (val) {
      this.router.navigate(['/resumen-ejecutivo', val]);
    } else {
      this.router.navigate(['/resumen-ejecutivo']);
    }
  }

  whatsAppUrl(): string {
    const sec = this.activeSector();
    return buildWhatsAppUrl(sec ? sec.whatsappMessage : CONTACT_CONFIG.defaultDemoMessage);
  }

  copyShareLink(): void {
    const sec = this.activeSector();
    const url = sec
      ? `${CONTACT_CONFIG.domain}/resumen-ejecutivo/${sec.slug}`
      : `${CONTACT_CONFIG.domain}/resumen-ejecutivo`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        this.copied.set(true);
        setTimeout(() => this.copied.set(false), 2400);
      });
    }
  }

  printSheet(): void {
    if (typeof window !== 'undefined') {
      window.print();
    }
  }
}
