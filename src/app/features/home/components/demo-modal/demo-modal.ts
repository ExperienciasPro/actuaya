import { Component, Input, Output, EventEmitter, HostListener, OnChanges, SimpleChanges, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CONTACT_CONFIG, SECTORS_DATA, buildWhatsAppUrl } from '../../data/sectors.data';

export type DemoModalIntent = 'demo' | 'piloto' | 'sector-nuevo' | 'plan';

@Component({
  selector: 'um-demo-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    @if (open) {
      <div class="modal-backdrop" (click)="closeModal()" role="dialog" aria-modal="true" aria-labelledby="demo-modal-title">
        <div class="modal-card" (click)="$event.stopPropagation()">
          <button type="button" class="modal-close" (click)="closeModal()" aria-label="Cerrar ventana">
            <span class="material-symbols-rounded">close</span>
          </button>

          <div class="modal-head">
            <span class="modal-badge">{{ badgeText() }}</span>
            <h3 id="demo-modal-title">{{ modalTitle() }}</h3>
            <p>{{ modalSubtitle() }}</p>
          </div>

          @if (!submitted()) {
            <form class="modal-form" (ngSubmit)="onSubmit()">
              <div class="form-grid">
                <label class="field">
                  <span>Tu nombre *</span>
                  <input
                    type="text"
                    name="name"
                    [(ngModel)]="name"
                    required
                    placeholder="Ej: Carlos Martínez"
                  />
                </label>

                <label class="field">
                  <span>Empresa *</span>
                  <input
                    type="text"
                    name="company"
                    [(ngModel)]="company"
                    required
                    placeholder="Ej: Frío & Clima SAS"
                  />
                </label>
              </div>

              <div class="form-grid">
                <label class="field">
                  <span>Sector empresarial *</span>
                  <select name="sector" [(ngModel)]="sector" required>
                    @for (item of sectors; track item.slug) {
                      <option [value]="item.name">{{ item.shortName }}</option>
                    }
                    <option value="Otro sector (a la medida)">Otro sector (a la medida)</option>
                  </select>
                </label>

                <label class="field">
                  <span>Tamaño de equipo</span>
                  <select name="teamSize" [(ngModel)]="teamSize">
                    <option value="1 a 5 personas">1 a 5 personas</option>
                    <option value="6 a 15 personas">6 a 15 personas</option>
                    <option value="16 a 50 personas">16 a 50 personas</option>
                    <option value="Más de 50 personas">Más de 50 personas</option>
                  </select>
                </label>
              </div>

              @if (sector === 'Otro sector (a la medida)') {
                <label class="field">
                  <span>¿Cuál es tu sector? *</span>
                  <input
                    type="text"
                    name="customSector"
                    [(ngModel)]="customSector"
                    required
                    placeholder="Ej: Mantenimiento de ascensores, logística, clínicas..."
                  />
                </label>
              }

              <label class="field">
                <span>¿Qué proceso quieres ordenar primero? (opcional)</span>
                <textarea
                  name="notes"
                  rows="2"
                  [(ngModel)]="notes"
                  placeholder="Ej: Órdenes de servicio en campo, preventivos de equipos o informes en PDF."
                ></textarea>
              </label>

              <div class="modal-actions">
                <button type="submit" class="btn-submit">
                  <span class="material-symbols-rounded">chat</span>
                  Enviar y agendar por WhatsApp
                </button>
                <a class="btn-secondary-link" [href]="directWhatsAppUrl()" target="_blank" rel="noopener noreferrer">
                  Escribir directo al {{ contact.whatsappDisplay }}
                </a>
              </div>
            </form>
          } @else {
            <div class="modal-success">
              <span class="success-icon material-symbols-rounded">check_circle</span>
              <h4>¡Solicitud lista para enviar por WhatsApp!</h4>
              <p>
                Abrimos el chat con tu resumen listo para que un asesor de ActuaYa te agende el diagnóstico.
                Si no se abrió automáticamente, usa el botón de abajo.
              </p>
              <div class="success-actions">
                <a class="btn-submit" [href]="generatedUrl()" target="_blank" rel="noopener noreferrer">
                  <span class="material-symbols-rounded">open_in_new</span>
                  Abrir conversación en WhatsApp
                </a>
                <button type="button" class="btn-secondary-link" (click)="closeModal()">
                  Volver al sitio
                </button>
              </div>
            </div>
          }

          <div class="modal-foot">
            <span>¿Ya tienes cuenta en ActuaYa?</span>
            <a routerLink="/login" (click)="closeModal()">Iniciar sesión</a>
            <span class="dot">·</span>
            <a routerLink="/welcome" (click)="closeModal()">Crear cuenta</a>
          </div>
        </div>
      </div>
    }
  `,
  styleUrl: 'demo-modal.scss',
})
export class DemoModalComponent implements OnChanges {
  @Input() open = false;
  @Input() intent: DemoModalIntent = 'demo';
  @Input() preselectedSector = SECTORS_DATA[0].name;
  @Input() contextLabel = '';
  @Output() closed = new EventEmitter<void>();

  readonly sectors = SECTORS_DATA;
  readonly contact = CONTACT_CONFIG;

  name = '';
  company = '';
  sector = SECTORS_DATA[0].name;
  customSector = '';
  teamSize = '6 a 15 personas';
  notes = '';

  submitted = signal(false);
  generatedUrl = signal('');

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['open'] && this.open) {
      this.submitted.set(false);
      if (this.intent === 'sector-nuevo') {
        this.sector = 'Otro sector (a la medida)';
      } else if (this.preselectedSector) {
        this.sector = this.preselectedSector;
      }
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open) {
      this.closeModal();
    }
  }

  badgeText(): string {
    switch (this.intent) {
      case 'piloto':
        return 'PROGRAMA PILOTO · HVAC/R';
      case 'sector-nuevo':
        return 'VERTICAL A LA MEDIDA';
      case 'plan':
        return 'DIAGNÓSTICO Y COTIZACIÓN';
      default:
        return 'DEMOSTRACIÓN GUIADA';
    }
  }

  modalTitle(): string {
    switch (this.intent) {
      case 'piloto':
        return 'Postula al Piloto de Mantenimiento y Climatización';
      case 'sector-nuevo':
        return 'Cuéntanos cómo opera tu sector';
      case 'plan':
        return this.contextLabel ? `Cotizar: ${this.contextLabel}` : 'Agendar diagnóstico gratuito';
      default:
        return 'Agenda una demostración de ActuaYa';
    }
  }

  modalSubtitle(): string {
    switch (this.intent) {
      case 'sector-nuevo':
        return 'Evaluamos tu flujo operativo real para estructurar el módulo vertical que necesita tu empresa.';
      case 'piloto':
        return 'En 20 minutos revisamos tus equipos, técnicos y formatos actuales para arrancar sin fricción.';
      default:
        return 'Te mostramos la plataforma funcionando con ejemplos reales de tu industria. Sin compromiso.';
    }
  }

  directWhatsAppUrl(): string {
    const msg = this.contextLabel
      ? `Hola equipo de ActuaYa, quiero información sobre: ${this.contextLabel}.`
      : CONTACT_CONFIG.defaultDemoMessage;
    return buildWhatsAppUrl(msg);
  }

  onSubmit(): void {
    const finalSector =
      this.sector === 'Otro sector (a la medida)' && this.customSector.trim()
        ? `Otro sector: ${this.customSector.trim()}`
        : this.sector;

    const lines = [
      `Hola equipo de ActuaYa, solicito información (${this.modalTitle()}):`,
      `• Nombre: ${this.name.trim() || 'No indicado'}`,
      `• Empresa: ${this.company.trim() || 'No indicada'}`,
      `• Sector: ${finalSector}`,
      `• Tamaño de equipo: ${this.teamSize}`,
    ];

    if (this.contextLabel) {
      lines.push(`• Interés: ${this.contextLabel}`);
    }
    if (this.notes.trim()) {
      lines.push(`• Prioridad operativa: ${this.notes.trim()}`);
    }

    const url = buildWhatsAppUrl(lines.join('\n'));
    this.generatedUrl.set(url);
    this.submitted.set(true);

    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }

  closeModal(): void {
    this.submitted.set(false);
    this.closed.emit();
  }
}
