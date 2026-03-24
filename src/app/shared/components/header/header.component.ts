import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <header class="border-b bg-white">
      <nav class="container mx-auto flex items-center justify-between px-4 py-3">
        <a routerLink="/" class="text-lg font-semibold">PingPong Sessions</a>
      </nav>
    </header>
  `
})
export class HeaderComponent {}

