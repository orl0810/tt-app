import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-loader',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="flex items-center justify-center gap-2 text-sm text-gray-500"
      role="status"
      aria-live="polite"
    >
      <span class="inline-block h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-blue-500"></span>
      <span>{{ label() }}</span>
    </div>
  `
})
export class LoaderComponent {
  readonly label = input('Cargando...');
}

