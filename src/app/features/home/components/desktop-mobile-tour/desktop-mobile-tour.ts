import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DESKTOP_MOBILE_PHASES,
  DesktopMobilePhase,
} from '../../data/landing-content.data';

@Component({
  selector: 'um-desktop-mobile-tour',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="tour-shell">
      <!-- Selector de 3 fases para recorrer en vivo durante una reunión -->
      <div class="tour-stepper" role="tablist" aria-label="Fases del flujo Escritorio y Móvil">
        @for (phase of phases; track phase.id; let idx = $index) {
          <button
            type="button"
            role="tab"
            class="step-tab"
            [class.active]="activeIndex() === idx"
            [attr.aria-selected]="activeIndex() === idx"
            (click)="selectPhase(idx)"
          >
            <span class="step-num">{{ phase.stepNumber }}</span>
            <span class="step-copy">
              <span class="step-badge">{{ phase.badge }}</span>
              <span class="step-title">{{ phase.title }}</span>
            </span>
          </button>
        }
      </div>

      <!-- Escenario activo: narrativa + maqueta sincronizada Escritorio + Móvil -->
      @if (currentPhase(); as phase) {
        <div class="tour-stage" role="tabpanel">
          <div class="tour-narrative">
            <span class="phase-pill">{{ phase.badge }}</span>
            <h3>{{ phase.title }}</h3>
            <p class="phase-summary">{{ phase.summary }}</p>

            <ul class="phase-bullets">
              @for (item of phase.bullets; track item) {
                <li>
                  <span class="material-symbols-rounded">check_circle</span>
                  <span>{{ item }}</span>
                </li>
              }
            </ul>

            <div class="tour-controls">
              <button
                type="button"
                class="btn-step-nav"
                [disabled]="activeIndex() === 0"
                (click)="prevPhase()"
              >
                <span class="material-symbols-rounded">arrow_back</span>
                Fase anterior
              </button>
              <span class="step-counter">Fase {{ activeIndex() + 1 }} de {{ phases.length }}</span>
              <button
                type="button"
                class="btn-step-nav primary"
                [disabled]="activeIndex() === phases.length - 1"
                (click)="nextPhase()"
              >
                Siguiente fase
                <span class="material-symbols-rounded">arrow_forward</span>
              </button>
            </div>
          </div>

          <div class="tour-visuals" aria-label="Esquema sincronizado de interfaz escritorio y móvil">
            <!-- Maqueta vectorial de Escritorio -->
            <div class="mock-desktop">
              <div class="mock-window-bar">
                <div class="window-dots" aria-hidden="true">
                  <span class="dot orange"></span>
                  <span class="dot"></span>
                  <span class="dot"></span>
                </div>
                <span class="window-title">{{ phase.desktopMock.windowTitle }}</span>
                <span class="window-tag">{{ phase.desktopMock.contextTag }}</span>
              </div>

              @if (phase.screenshotDesktopUrl) {
                <img
                  class="mock-real-shot"
                  [src]="phase.screenshotDesktopUrl"
                  [alt]="phase.desktopMock.windowTitle"
                  loading="lazy"
                />
              } @else {
                <div class="mock-desktop-body">
                  <div class="mock-kpi-row">
                    @for (kpi of phase.desktopMock.kpis; track kpi.label) {
                      <div class="mock-kpi">
                        <span class="kpi-label">{{ kpi.label }}</span>
                        <strong class="kpi-val">{{ kpi.value }}</strong>
                      </div>
                    }
                  </div>

                  <div class="mock-table">
                    @for (row of phase.desktopMock.rows; track row.code) {
                      <div class="mock-row">
                        <span class="row-code">{{ row.code }}</span>
                        <div class="row-main">
                          <strong>{{ row.task }}</strong>
                          <span>{{ row.owner }}</span>
                        </div>
                        <span class="row-status" [class]="'tone-' + row.tone">{{ row.status }}</span>
                      </div>
                    }
                  </div>
                </div>
              }
            </div>

            <!-- Conector de sincronización -->
            <div class="sync-bridge" aria-hidden="true">
              <span class="material-symbols-rounded">sync</span>
              <span>Sincronización en vivo</span>
            </div>

            <!-- Maqueta vectorial de Móvil -->
            <div class="mock-mobile">
              <div class="mobile-notch" aria-hidden="true"></div>
              <div class="mobile-header">
                <span class="mobile-role">{{ phase.mobileMock.roleTag }}</span>
                <strong>{{ phase.mobileMock.screenTitle }}</strong>
              </div>

              @if (phase.screenshotMobileUrl) {
                <img
                  class="mock-real-shot"
                  [src]="phase.screenshotMobileUrl"
                  [alt]="phase.mobileMock.screenTitle"
                  loading="lazy"
                />
              } @else {
                <div class="mobile-card-focus">
                  <strong>{{ phase.mobileMock.activeCardTitle }}</strong>
                  <span>{{ phase.mobileMock.activeCardMeta }}</span>
                </div>

                <ul class="mobile-checklist">
                  @for (chk of phase.mobileMock.checklist; track chk.label) {
                    <li [class.is-done]="chk.done">
                      <span class="material-symbols-rounded">
                        {{ chk.done ? 'check_circle' : 'radio_button_unchecked' }}
                      </span>
                      <span>{{ chk.label }}</span>
                    </li>
                  }
                </ul>

                <div class="mobile-sync-pill">
                  <span class="material-symbols-rounded">bolt</span>
                  <span>{{ phase.mobileMock.syncActionLabel }}</span>
                </div>
              }
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styleUrl: 'desktop-mobile-tour.scss',
})
export class DesktopMobileTourComponent {
  readonly phases: DesktopMobilePhase[] = DESKTOP_MOBILE_PHASES;
  readonly activeIndex = signal(0);
  readonly currentPhase = computed(() => this.phases[this.activeIndex()]);

  selectPhase(idx: number): void {
    this.activeIndex.set(idx);
  }

  prevPhase(): void {
    const idx = this.activeIndex();
    if (idx > 0) this.activeIndex.set(idx - 1);
  }

  nextPhase(): void {
    const idx = this.activeIndex();
    if (idx < this.phases.length - 1) this.activeIndex.set(idx + 1);
  }
}
