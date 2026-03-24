import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { SessionService } from '../../../../core/services/session.service';
import type { Session } from '../../../../core/interfaces/session.interface';
import { ExerciseItemComponent } from '../../components/exercise-item/exercise-item.component';
import { PremiumBadgeComponent } from '../../components/premium-badge/premium-badge.component';
import { LoaderComponent } from '../../../../shared/components/loader/loader.component';
import { ErrorMessageComponent } from '../../../../shared/components/error-message/error-message.component';

@Component({
  selector: 'app-session-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    NgOptimizedImage,
    ExerciseItemComponent,
    PremiumBadgeComponent,
    LoaderComponent,
    ErrorMessageComponent
  ],
  template: `
    <section class="container mx-auto px-4 py-6">
      <a
        routerLink="/sessions"
        class="mb-4 inline-flex items-center text-sm text-blue-600 hover:text-blue-700"
      >
        ← Volver al listado
      </a>

      @if (loading()) {
        <app-loader />
      } @else {
        @if (error()) {
          <app-error-message [message]="error()" class="mb-4" />
        }

        @if (sesionActual()) {
          <article class="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <section class="space-y-4">
              @if (sesionActual()?.coverImageUrl) {
                <div class="relative h-56 w-full overflow-hidden rounded-lg md:h-72">
                  <img
                    ngSrc="{{ sesionActual()?.coverImageUrl }}"
                    alt="Portada de la sesión {{ sesionActual()?.title }}"
                    fill
                    class="h-full w-full object-cover"
                  />
                </div>
              }

              <header class="space-y-2">
                <div class="flex flex-wrap items-center gap-2">
                  <h1 class="text-2xl font-semibold text-gray-900">
                    {{ sesionActual()?.title }}
                  </h1>

                  @if (sesionActual()?.isPremium) {
                    <app-premium-badge />
                  }
                </div>

                <div class="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                  <span
                    class="inline-flex items-center rounded-full px-2 py-0.5 font-medium"
                    [class.bg-emerald-100]="sesionActual()?.level === 'beginner'"
                    [class.text-emerald-800]="sesionActual()?.level === 'beginner'"
                    [class.bg-blue-100]="sesionActual()?.level === 'intermediate'"
                    [class.text-blue-800]="sesionActual()?.level === 'intermediate'"
                    [class.bg-purple-100]="sesionActual()?.level === 'advanced'"
                    [class.text-purple-800]="sesionActual()?.level === 'advanced'"
                  >
                    {{ sesionActual()?.level }}
                  </span>

                  <span aria-hidden="true">•</span>
                  <span>{{ sesionActual()?.durationMinutes }} min</span>
                </div>
              </header>

              <p class="text-sm text-gray-700">
                {{ sesionActual()?.summary }}
              </p>

              <section>
                <h2 class="mb-2 text-sm font-semibold text-gray-900">
                  Ejercicios
                </h2>

                @if (sesionActual()?.exercises?.length) {
                  <ol class="space-y-2">
                    @for (ejercicio of sesionActual()?.exercises; track ejercicio.order) {
                      <app-exercise-item [exercise]="ejercicio" />
                    }
                  </ol>
                } @else {
                  <p class="text-sm text-gray-500">
                    Esta sesión aún no tiene ejercicios definidos.
                  </p>
                }
              </section>
            </section>

            <aside class="space-y-4 rounded-lg border border-gray-200 bg-white p-4">
              <h2 class="text-sm font-semibold text-gray-900">
                Entrenador
              </h2>
              <p class="text-sm text-gray-700">
                {{ sesionActual()?.coachName }}
              </p>
            </aside>
          </article>
        } @else {
          <p class="text-sm text-gray-500">
            No se encontró la sesión solicitada.
          </p>
        }
      }
    </section>
  `
})
export class SessionDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly sessionService = inject(SessionService);

  readonly loading = this.sessionService.loading;
  readonly error = this.sessionService.error;
  readonly session = signal<Session | null>(null);

  readonly sesionActual = computed(() => this.session());

  constructor() {
    const sessionId = this.route.snapshot.paramMap.get('id');
    if (sessionId) {
      this.session.set(this.sessionService.getSessionById(sessionId) ?? null);
    }
  }
}

