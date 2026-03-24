import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-subscription',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="container mx-auto px-4 py-6">
      <h1 class="text-2xl font-semibold mb-4">Suscripción</h1>
      <p class="text-sm text-gray-500">
        Gestión de la suscripción premium (placeholder).
      </p>
    </section>
  `
})
export class SubscriptionComponent {}

