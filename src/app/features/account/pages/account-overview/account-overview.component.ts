import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-account-overview',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="container mx-auto px-4 py-6">
      <h1 class="text-2xl font-semibold mb-4">Mi cuenta</h1>
      <p class="text-sm text-gray-500">Resumen de la cuenta del usuario.</p>
    </section>
  `
})
export class AccountOverviewComponent {
  private readonly authService = inject(AuthService);
  readonly currentUser = this.authService.currentUser;

}

