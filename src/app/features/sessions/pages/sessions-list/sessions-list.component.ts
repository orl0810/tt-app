import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { SessionService } from '../../../../core/services/session.service';
import type { Session } from '../../../../core/interfaces/session.interface';
import { SessionCardComponent } from '../../components/session-card/session-card.component';
import {
  SessionFiltersComponent,
  type SessionFiltersChange
} from '../../components/session-filters/session-filters.component';
import { LoaderComponent } from '../../../../shared/components/loader/loader.component';
import { ErrorMessageComponent } from '../../../../shared/components/error-message/error-message.component';

@Component({
  selector: 'app-sessions-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SessionCardComponent, SessionFiltersComponent, LoaderComponent, ErrorMessageComponent],
  template: `
    <section class="container mx-auto px-4 py-6">
      <header class="mb-4">
        <h1 class="text-2xl font-semibold mb-1">Sesiones</h1>
        <p class="text-sm text-gray-500">Listado de sesiones disponibles.</p>
      </header>

      <app-session-filters
        (filtersChange)="onFiltersChange($event)"
      />

      @if (loading()) {
        <div class="mt-6">
          <app-loader />
        </div>
      } @else {
        @if (error()) {
          <app-error-message class="mt-4" [message]="error()" />
        }

        <section class="mt-6">
          @if (filteredSessions().length === 0) {
            <p class="text-sm text-gray-500">
              No hay sesiones que coincidan con los filtros seleccionados.
            </p>
          } @else {
            <div
              class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              @for (sesion of filteredSessions(); track sesion.id) {
                <app-session-card [session]="sesion" />
              }
            </div>
          }
        </section>
      }
    </section>
  `
})
export class SessionsListComponent {
  private readonly sessionService = inject(SessionService);

  readonly loading = this.sessionService.loading;
  readonly error = this.sessionService.error;
  readonly sessions = this.sessionService.sessions;

  readonly nivelFiltro = signal<NonNullable<SessionFiltersChange['level']>>('all');
  readonly suscripcionFiltro = signal<NonNullable<SessionFiltersChange['subscription']>>('all');
  readonly objetivosFiltro = signal<string[]>([]);
  readonly duracionFiltro = signal<NonNullable<SessionFiltersChange['durationMinutes']>>('all');
  readonly mesaFiltro = signal<NonNullable<SessionFiltersChange['table']>>('all');

  readonly filteredSessions = computed<Session[]>(() => {
    let sesiones = this.sessions();

    const nivelActual = this.nivelFiltro();
    const suscripcionActual = this.suscripcionFiltro();
    const objetivosActuales = this.objetivosFiltro();
    const duracionActual = this.duracionFiltro();
    const mesaActual = this.mesaFiltro();

    if (nivelActual !== 'all') {
      sesiones = sesiones.filter((sesion) => sesion.level === nivelActual);
    }

    if (suscripcionActual === 'free') {
      sesiones = sesiones.filter((sesion) => !sesion.isPremium);
    } else if (suscripcionActual === 'premium') {
      sesiones = sesiones.filter((sesion) => sesion.isPremium);
    }

    if (objetivosActuales.length > 0) {
      sesiones = sesiones.filter((sesion) =>
        sesion.objectives.some((obj) => objetivosActuales.includes(obj))
      );
    }

    if (duracionActual !== 'all') {
      sesiones = sesiones.filter((sesion) => sesion.durationMinutes === duracionActual);
    }

    if (mesaActual !== 'all') {
      sesiones = sesiones.filter((sesion) => sesion.table === mesaActual);
    }

    return sesiones;
  });

  constructor() {
    void this.sessionService.loadSessions();
  }

  onFiltersChange(filtros: SessionFiltersChange): void {
    this.nivelFiltro.set(filtros.level ?? 'all');
    this.suscripcionFiltro.set(filtros.subscription ?? 'all');
    this.objetivosFiltro.set(filtros.objectives ?? []);
    this.duracionFiltro.set(filtros.durationMinutes ?? 'all');
    this.mesaFiltro.set(filtros.table ?? 'all');
  }
}

