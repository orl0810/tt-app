import { Injectable, signal } from '@angular/core';
import type { Favorite } from '../interfaces/favorite.interface';

@Injectable({
  providedIn: 'root'
})
export class FavoriteService {
  readonly favorites = signal<Favorite[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  async loadFavoritesByUser(userId: string): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      // TODO: Implement Firestore query to load favorites for user
      this.favorites.set([]);
    } catch (err) {
      this.error.set('Error al cargar favoritos');
      console.error('loadFavoritesByUser error', err);
    } finally {
      this.loading.set(false);
    }
  }
}

