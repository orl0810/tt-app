import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-register',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="mx-auto max-w-md px-4 py-8">
      <h1 class="text-2xl font-semibold text-center">Crear cuenta</h1>
      <p class="mt-2 text-center text-sm text-gray-500">
        Pantalla de registro (placeholder).
      </p>
    </section>
  `
})
export class RegisterComponent {}

