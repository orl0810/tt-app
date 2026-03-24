import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FavoriteService } from '../../../../core/services/favorite.service';

@Component({
  selector: 'app-favorites-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="container mx-auto px-4 py-6">
      <h1 class="text-2xl font-semibold mb-4">Favoritos</h1>
      <p class="text-sm text-gray-500">Listado de sesiones marcadas como favoritas.</p>
    </section>
  `
})
export class FavoritesListComponent {
  private readonly favoriteService = inject(FavoriteService);
  readonly favorites = this.favoriteService.favorites;
  readonly loading = this.favoriteService.loading;
  readonly error = this.favoriteService.error;

}

