import { Injectable, signal } from '@angular/core';
import type { User } from '../interfaces/user.interface';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  readonly users = signal<User[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  async loadUserById(uid: string): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      // TODO: Implement Firestore query to load user by uid
    } catch (err) {
      this.error.set('Error al cargar usuario');
      console.error('loadUserById error', err);
    } finally {
      this.loading.set(false);
    }
  }
}

