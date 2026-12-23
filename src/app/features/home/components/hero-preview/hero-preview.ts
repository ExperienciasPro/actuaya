import { Component, Input, Output, EventEmitter, signal, computed, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SECTORS_DATA, SectorConfig } from '../../data/sectors.data';

@Component({
  selector: 'um-hero-preview',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="preview-shell" role="region" aria-label="Vista previa interactiva por sector">
      <!-- Top bar estilo app -->
      <div class="preview-topbar">
        <div class="window-dots" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
        <div class="preview-url">
          <span class="material-symbols-rounded">lock</span>
          <span>app.actuaya.co/{{ currentSector().slug }}</span>
        </div>
        <span class="status-pill" [class]="'status-' + currentSector().status">
          {{ currentSector().statusLabel }}
        </span>
      </div>

      <!-- Selector interactivo de sector -->
      @if (showSelector) {
        <div class="preview-switcher" role="tablist" aria-label="Cambiar vista de sector">
          @for (sector of sectors; track sector.slug) {
            <button
              type="button"
              role="tab"
              class="switcher-chip"
              [class.active]="sector.slug === currentSector().slug"
              [attr.aria-selected]="sector.slug === currentSector().slug"
              (click)="selectSector(sector.slug)"
            >
              <span class="material-symbols-rounded">{{ sector.icon }}</span>
              <span>{{ sector.shortName }}</span>
            </button>
          }
        </div>
      }

      <!-- Cuerpo del tablero -->
      <div class="preview-body">
        <div class="board-head">
          <div>
            <h3>{{ currentSector().heroPreview.boardTitle }}</h3>
            <p>{{ currentSector().heroPreview.boardSubtitle }}</p>
          </div>
          <span class="live-indicator">
            <span class="live-dot"></span>
            En vivo
          </span>
        </div>

        <!-- Métricas operativas -->
        <div class="metrics-row">
          @for (m of currentSector().heroPreview.metrics; track m.label) {
            <div class="metric-box" [class]="'tone-' + m.tone">
              <span class="metric-label">{{ m.label }}</span>
              <strong class="metric-val">{{ m.value }}</strong>
              <span class="metric-trend">{{ m.trend }}</span>
            </div>
          }
        </div>

        <!-- Lista de órdenes / operación -->
        <div class="ops-list">
          @for (item of currentSector().heroPreview.items; track item.code) {
            <div class="ops-item">
              <div class="ops-main">
                <span class="ops-code">{{ item.code }}</span>
                <div class="ops-copy">
                  <strong>{{ item.title }}</strong>
                  <span>{{ item.meta }}</span>
                </div>
              </div>
              <span class="ops-badge" [class]="'badge-' + item.badgeTone">
                {{ item.badge }}
              </span>
            </div>
          }
        </div>

        <!-- Barra de conexión con Suite Complementaria -->
        <div class="preview-footer">
          <div class="footer-left">
            <span class="material-symbols-rounded">check_circle</span>
            <span>{{ currentSector().heroPreview.footerNote }}</span>
          </div>
          <span class="sync-tag">
            <span class="material-symbols-rounded">hub</span>
            {{ currentSector().heroPreview.syncedModule }}
          </span>
        </div>
      </div>
    </div>
  `,
  styleUrl: 'hero-preview.scss',
})
export class HeroPreviewComponent implements OnChanges {
  @Input() selectedSlug = SECTORS_DATA[0].slug;
  @Input() showSelector = true;
  @Output() sectorChange = new EventEmitter<string>();

  readonly sectors = SECTORS_DATA;
  private activeSlug = signal<string>(SECTORS_DATA[0].slug);

  readonly currentSector = computed<SectorConfig>(() => {
    return this.sectors.find((s) => s.slug === this.activeSlug()) ?? this.sectors[0];
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedSlug'] && this.selectedSlug) {
      this.activeSlug.set(this.selectedSlug);
    }
  }

  selectSector(slug: string): void {
    this.activeSlug.set(slug);
    this.sectorChange.emit(slug);
  }
}
