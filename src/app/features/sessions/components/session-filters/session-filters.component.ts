import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';

export type SessionLevel = 'beginner' | 'intermediate' | 'advanced';
export type SessionLevelFilter = 'all' | SessionLevel;

export type SubscriptionFilter = 'all' | 'free' | 'premium';

export type TableFilter = 'all' | 'with' | 'without';

export type DurationFilter = 'all' | 30 | 45 | 60 | 90;

export type ObjectiveKey =
  | 'forehand'
  | 'backhand'
  | 'service'
  | 'mobility'
  | 'consistency'
  | 'footwork'
  | 'third-ball';

export type SessionFiltersChange = {
  level?: SessionLevelFilter;
  subscription?: SubscriptionFilter;
  objectives?: ObjectiveKey[];
  durationMinutes?: DurationFilter;
  table?: TableFilter;
};

const LEVELS: SessionLevelFilter[] = ['all', 'beginner', 'intermediate', 'advanced'];
const SUBSCRIPTIONS: SubscriptionFilter[] = ['all', 'free', 'premium'];
const DURATION_OPTIONS: DurationFilter[] = ['all', 30, 45, 60, 90];
const TABLE_OPTIONS: TableFilter[] = ['all', 'with', 'without'];

const OBJECTIVE_OPTIONS: Array<{ key: ObjectiveKey; label: string }> = [
  { key: 'forehand', label: 'Forehand' },
  { key: 'backhand', label: 'Backhand' },
  { key: 'service', label: 'Service' },
  { key: 'third-ball', label: 'Third-ball' },
  { key: 'mobility', label: 'Mobility' },
  { key: 'footwork', label: 'Footwork' },
  { key: 'consistency', label: 'Consistency' }
];

@Component({
  selector: 'app-session-filters',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="mb-4">
      <div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
        <div class="w-full sm:w-40">
          <label class="mb-1 block text-xs font-medium text-gray-600" for="level">
            Nivel
          </label>
          <select
            id="level"
            class="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
            [value]="level()"
            (change)="onLevelChange($event)"
          >
            @for (opt of levels; track opt) {
              <option [value]="opt">
                {{
                  opt === 'all'
                    ? 'Todos'
                    : opt === 'beginner'
                      ? 'Beginner'
                      : opt === 'intermediate'
                        ? 'Intermediate'
                        : 'Advanced'
                }}
              </option>
            }
          </select>
        </div>

        <div class="w-full sm:w-40">
          <label
            class="mb-1 block text-xs font-medium text-gray-600"
            for="subscription"
          >
            Suscripción
          </label>
          <select
            id="subscription"
            class="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
            [value]="subscription()"
            (change)="onSubscriptionChange($event)"
          >
            @for (opt of subscriptions; track opt) {
              <option [value]="opt">
                {{
                  opt === 'all'
                    ? 'Todos'
                    : opt === 'free'
                      ? 'Free'
                      : 'Premium'
                }}
              </option>
            }
          </select>
        </div>

        <div class="w-full sm:w-40">
          <label
            class="mb-1 block text-xs font-medium text-gray-600"
            for="duration"
          >
            Duración
          </label>
          <select
            id="duration"
            class="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
            [value]="durationMinutes()"
            (change)="onDurationChange($event)"
          >
            @for (opt of durationOptions; track opt) {
              <option [value]="opt">
                {{
                  opt === 'all' ? 'Todas' : opt + ' min'
                }}
              </option>
            }
          </select>
        </div>

        <div class="w-full sm:w-40">
          <label class="mb-1 block text-xs font-medium text-gray-600" for="table">
            Mesa
          </label>
          <select
            id="table"
            class="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
            [value]="table()"
            (change)="onTableChange($event)"
          >
            @for (opt of tableOptions; track opt) {
              <option [value]="opt">
                {{
                  opt === 'all' ? 'Todas' : opt === 'with' ? 'Con mesa' : 'Sin mesa'
                }}
              </option>
            }
          </select>
        </div>
      </div>

      <div class="mt-4">
        <h2 class="mb-2 text-sm font-semibold text-gray-900">Objetivos</h2>

        <div class="flex flex-wrap gap-2">
          @for (opt of objectiveOptions; track opt.key) {
            <label class="inline-flex cursor-pointer items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                class="h-4 w-4"
                [checked]="objetivosSeleccionados().includes(opt.key)"
                (change)="onObjectiveToggle(opt.key, $event)"
              />
              {{ opt.label }}
            </label>
          }
        </div>
      </div>

      <div class="mt-4 flex items-center justify-end">
        <button
          type="button"
          class="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700"
          (click)="onResetFilters()"
        >
          Limpiar filtros
        </button>
      </div>
    </section>
  `
})
export class SessionFiltersComponent {
  readonly filtersChange = output<SessionFiltersChange>();

  readonly levels = LEVELS;
  readonly subscriptions = SUBSCRIPTIONS;
  readonly durationOptions = DURATION_OPTIONS;
  readonly tableOptions = TABLE_OPTIONS;
  readonly objectiveOptions = OBJECTIVE_OPTIONS;

  readonly level = signal<SessionLevelFilter>('all');
  readonly subscription = signal<SubscriptionFilter>('all');
  readonly durationMinutes = signal<DurationFilter>('all');
  readonly table = signal<TableFilter>('all');
  readonly objetivosSeleccionados = signal<ObjectiveKey[]>([]);

  constructor() {
    this.emitFilters();
  }

  onResetFilters(): void {
    this.level.set('all');
    this.subscription.set('all');
    this.durationMinutes.set('all');
    this.table.set('all');
    this.objetivosSeleccionados.set([]);

    this.emitFilters();
  }

  onLevelChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.level.set(value as SessionLevelFilter);
    this.emitFilters();
  }

  onSubscriptionChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.subscription.set(value as SubscriptionFilter);
    this.emitFilters();
  }

  onDurationChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.durationMinutes.set(
      value === 'all' ? 'all' : (Number(value) as DurationFilter)
    );
    this.emitFilters();
  }

  onTableChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.table.set(value as TableFilter);
    this.emitFilters();
  }

  onObjectiveToggle(objective: ObjectiveKey, event: Event): void {
    const input = event.target as HTMLInputElement;
    const checked = input.checked;
    const actuales = this.objetivosSeleccionados();

    const siguientes = checked
      ? actuales.includes(objective)
        ? actuales
        : [...actuales, objective]
      : actuales.filter((item) => item !== objective);

    this.objetivosSeleccionados.set(siguientes);
    this.emitFilters();
  }

  private emitFilters(): void {
    this.filtersChange.emit({
      level: this.level(),
      subscription: this.subscription(),
      objectives: this.objetivosSeleccionados(),
      durationMinutes: this.durationMinutes(),
      table: this.table()
    });
  }
}

