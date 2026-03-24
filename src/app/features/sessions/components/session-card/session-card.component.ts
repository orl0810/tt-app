import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import type { Session } from '../../../../core/interfaces/session.interface';

@Component({
  selector: 'app-session-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, RouterLink],
  template: `
    <article
      class="group flex h-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-within:ring-2 focus-within:ring-blue-500"
    >
      <a
        class="flex h-full flex-col"
        [routerLink]="['/sessions', session()?.id]"
      >
        @if (session()?.coverImageUrl) {
          <div class="relative h-40 w-full overflow-hidden">
            <img
              ngSrc="{{ session()?.coverImageUrl }}"
              alt="Portada de la sesión {{ session()?.title }}"
              fill
              class="h-full w-full object-cover transition duration-200 group-hover:scale-105"
            />
          </div>
        }

        <div class="flex flex-1 flex-col gap-2 p-4">
          <header class="flex items-start justify-between gap-2">
            <h2 class="line-clamp-2 text-base font-semibold text-gray-900">
              {{ session()?.title }}
            </h2>

            @if (session()?.isPremium) {
              <span
                class="inline-flex items-center rounded-full bg-yellow-400/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-yellow-500"
              >
                PREMIUM
              </span>
            }
          </header>

          <div class="flex items-center gap-2 text-xs text-gray-500">
            <span
              class="inline-flex items-center rounded-full px-2 py-0.5 font-medium"
              [class.bg-emerald-100]="session()?.level === 'beginner'"
              [class.text-emerald-800]="session()?.level === 'beginner'"
              [class.bg-blue-100]="session()?.level === 'intermediate'"
              [class.text-blue-800]="session()?.level === 'intermediate'"
              [class.bg-purple-100]="session()?.level === 'advanced'"
              [class.text-purple-800]="session()?.level === 'advanced'"
            >
              {{ session()?.level }}
            </span>

            <span aria-hidden="true">•</span>
            <span>{{ session()?.durationMinutes }} min</span>
          </div>

          <p class="line-clamp-2 text-sm text-gray-600">
            {{ session()?.summary }}
          </p>

          <p class="mt-auto text-xs font-medium text-gray-500">
            {{ session()?.coachName }}
          </p>
        </div>
      </a>
    </article>
  `
})
export class SessionCardComponent {
  readonly session = input<Session | null>(null);
}

