import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet],
  template: `
    <main class="flex min-h-screen items-center justify-center bg-gray-50">
      <section class="w-full max-w-md rounded-xl bg-white p-6 shadow-md">
        <router-outlet />
      </section>
    </main>
  `
})
export class AuthLayoutComponent {}

