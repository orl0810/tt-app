import { Injectable, computed, signal } from '@angular/core';
import type { User } from '../interfaces/user.interface';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly currentUserSignal = signal<User | null>(null);

  readonly currentUser = computed(() => this.currentUserSignal());
  readonly isAuthenticated = computed(() => this.currentUserSignal() !== null);
  readonly isPremium = computed(
    () => this.currentUserSignal()?.planType === 'premium'
  );

  async handleLogin(): Promise<void> {
    // TODO: Implement Firebase Auth login flow
  }

  async handleLogout(): Promise<void> {
    // TODO: Implement Firebase Auth logout flow
    this.currentUserSignal.set(null);
  }

  setUser(user: User | null): void {
    this.currentUserSignal.set(user);
  }
}

