import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="mx-auto flex max-w-md flex-col gap-4 px-4 py-8">
      <h1 class="text-2xl font-semibold text-center">Iniciar sesión</h1>
      <button
        type="button"
        class="mt-4 w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        [disabled]="isSubmitting()"
        (click)="onLogin()"
      >
        {{ isSubmitting() ? 'Entrando...' : 'Continuar' }}
      </button>
    </section>
  `
})
export class LoginComponent {
  readonly isSubmitting = signal(false);

  constructor(private readonly authService: AuthService) {}

  async onLogin(): Promise<void> {
    this.isSubmitting.set(true);
    try {
      await this.authService.handleLogin();
    } finally {
      this.isSubmitting.set(false);
    }
  }
}

