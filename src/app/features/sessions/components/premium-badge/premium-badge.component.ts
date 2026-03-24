import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-premium-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="inline-flex items-center gap-1 rounded-full bg-yellow-400/10 px-2 py-0.5 text-xs font-semibold text-yellow-500"
    >
      <span class="i-heroicons-lock-closed-20-solid"></span>
      PREMIUM
    </span>
  `
})
export class PremiumBadgeComponent {}

