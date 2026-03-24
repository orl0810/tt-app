import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Exercise } from '../../../../core/interfaces/exercise.interface';

@Component({
  selector: 'app-exercise-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <li class="flex flex-col gap-1 rounded-md border border-gray-200 p-3">
      <span class="text-sm font-medium">{{ exercise()?.title }}</span>
      <span class="text-xs text-gray-500">{{ exercise()?.description }}</span>
    </li>
  `
})
export class ExerciseItemComponent {
  readonly exercise = input<Exercise | null>(null);
}

