import { Component, Input, OnChanges, SimpleChanges, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  CLOSING_CONTENT,
  CONTACT_CONFIG,
  SECTORS_DATA,
  buildWhatsAppUrl,
} from '../../data/landing-content.data';

@Component({
  selector: 'um-b2b-lead-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="lead-card">
      @if (!submitted()) {
        <div class="lead-card-head">
          <span class="lead-eyebrow">CALIFICACIÓN RÁPIDA PARA DEMO B2B</span>
          <h3>Solicita una demostración adaptada a tu operación</h3>
          <p>Completa estos datos breves para preparar la sesión con el flujo de tu sector.</p>
        </div>

        <form class="lead-form" (ngSubmit)="onSubmit()" novalidate>
          <div class="field-row">
            <label class="field">
              <span>Nombre y cargo *</span>
              <input
                type="text"
                name="name"
                [(ngModel)]="name"
                required
                placeholder="Ej: Andrés Gómez — Gerente Operativo"
              />
            </label>

            <label class="field">
              <span>Empresa *</span>
              <input
                type="text"
                name="company"
                [(ngModel)]="company"
                required
                placeholder="Ej: Ingeniería & Servicios SAS"
              />
            </label>
          </div>

          <div class="field-row">
            <label class="field">
              <span>Sector empresarial *</span>
              <select name="sector" [(ngModel)]="sector">
                @for (sec of sectors; track sec.slug) {
                  <option [value]="sec.shortName">{{ sec.shortName }}</option>
                }
                <option value="Otro sector B2B / A la medida">Otro sector B2B / A la medida</option>
              </select>
            </label>

            <label class="field">
              <span>Tamaño del equipo *</span>
              <select name="teamSize" [(ngModel)]="teamSize">
                @for (opt of teamSizes; track opt) {
                  <option [value]="opt">{{ opt }}</option>
                }
              </select>
            </label>
          </div>

          <label class="field">
            <span>WhatsApp o correo corporativo *</span>
            <input
              type="text"
              name="contactChannel"
              [(ngModel)]="contactChannel"
              required
              placeholder="Ej: +57 310 000 0000 o gerencia@tuempresa.com"
            />
          </label>

          <label class="field">
            <span>Principal reto operativo que buscas resolver *</span>
            <textarea
              name="challenge"
              rows="2"
              [(ngModel)]="challenge"
              required
              placeholder="Ej: Controlar órdenes de técnicos en campo, unificar inventario y POS, o migrar contratos de Excel."
            ></textarea>
          </label>

          @if (validationError()) {
            <p class="form-error" role="alert">{{ validationError() }}</p>
          }

          <div class="lead-actions">
            <button type="submit" class="btn-submit-b2b">
              <span>Agendar demo personalizada</span>
              <span class="material-symbols-rounded">arrow_forward</span>
            </button>

            <a
              class="btn-direct-wa"
              [href]="contextualWhatsAppUrl()"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="material-symbols-rounded">chat</span>
              <span>Conversar directo por WhatsApp ({{ contact.whatsappDisplay }})</span>
            </a>
          </div>
        </form>
      } @else {
        <div class="lead-success" role="status">
          <span class="success-badge material-symbols-rounded">verified</span>
          <h3>Resumen comercial listo para agendar</h3>
          <p>
            Hemos preparado tu ficha de calificación para <strong>{{ company }}</strong> ({{ sector }}).
            Continúa por el canal que prefieras para confirmar fecha y hora con un consultor:
          </p>

          <div class="summary-preview">
            <div><strong>Contacto:</strong> {{ name }} · {{ contactChannel }}</div>
            <div><strong>Equipo:</strong> {{ teamSize }}</div>
            <div><strong>Reto principal:</strong> {{ challenge }}</div>
          </div>

          <div class="success-buttons">
            <a
              class="btn-submit-b2b"
              [href]="generatedWhatsAppUrl()"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="material-symbols-rounded">chat</span>
              <span>Enviar resumen por WhatsApp</span>
            </a>

            <a class="btn-direct-wa" [href]="generatedMailtoUrl()">
              <span class="material-symbols-rounded">mail</span>
              <span>Enviar por correo a {{ contact.email }}</span>
            </a>
          </div>

          <button type="button" class="btn-edit-again" (click)="resetConfirmation()">
            Editar datos ingresados
          </button>
        </div>
      }
    </div>
  `,
  styleUrl: 'b2b-lead-form.scss',
})
export class B2bLeadFormComponent implements OnChanges {
  @Input() selectedSectorName = SECTORS_DATA[0].shortName;

  readonly sectors = SECTORS_DATA;
  readonly teamSizes = CLOSING_CONTENT.teamSizeOptions;
  readonly contact = CONTACT_CONFIG;

  name = '';
  company = '';
  sector = SECTORS_DATA[0].shortName;
  teamSize: string = CLOSING_CONTENT.teamSizeOptions[1];
  contactChannel = '';
  challenge = '';

  validationError = signal('');
  submitted = signal(false);
  generatedWhatsAppUrl = signal('');
  generatedMailtoUrl = signal('');

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedSectorName'] && this.selectedSectorName) {
      this.sector = this.selectedSectorName;
    }
  }

  contextualWhatsAppUrl(): string {
    const found = this.sectors.find(
      (s) => s.shortName === this.sector || s.name === this.sector
    );
    const msg = found
      ? found.whatsappMessage
      : `Hola equipo comercial de ActuaYa, quiero evaluar una demo personalizada para el sector: ${this.sector}.`;
    return buildWhatsAppUrl(msg);
  }

  onSubmit(): void {
    if (!this.name.trim() || !this.company.trim()) {
      this.validationError.set('Por favor ingresa tu nombre y el nombre de tu empresa.');
      return;
    }
    const channel = this.contactChannel.trim();
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(channel);
    const looksLikePhone = /[0-9]{7,}/.test(channel.replace(/\s|-|\+/g, ''));
    if (!looksLikeEmail && !looksLikePhone) {
      this.validationError.set('Ingresa un número de WhatsApp o un correo corporativo válido.');
      return;
    }
    if (!this.challenge.trim() || this.challenge.trim().length < 8) {
      this.validationError.set('Cuéntanos brevemente qué reto operativo quieres resolver.');
      return;
    }

    this.validationError.set('');

    const summaryLines = [
      `Hola equipo comercial de ActuaYa, solicito agendar una demo B2B personalizada:`,
      `• Nombre: ${this.name.trim()}`,
      `• Empresa: ${this.company.trim()}`,
      `• Sector: ${this.sector}`,
      `• Tamaño del equipo: ${this.teamSize}`,
      `• Contacto: ${channel}`,
      `• Reto operativo principal: ${this.challenge.trim()}`,
    ];

    const waUrl = buildWhatsAppUrl(summaryLines.join('\n'));
    const mailSubject = encodeURIComponent(`Solicitud de Demo B2B — ${this.company.trim()} (${this.sector})`);
    const mailBody = encodeURIComponent(summaryLines.join('\n'));

    this.generatedWhatsAppUrl.set(waUrl);
    this.generatedMailtoUrl.set(`mailto:${this.contact.email}?subject=${mailSubject}&body=${mailBody}`);
    this.submitted.set(true);

    if (typeof window !== 'undefined') {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  }

  resetConfirmation(): void {
    this.submitted.set(false);
  }
}
