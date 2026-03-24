import { Injectable, signal } from '@angular/core';
import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private app: FirebaseApp | null = null;
  private authInstance: Auth | null = null;
  private firestoreInstance: Firestore | null = null;

  readonly initialized = signal(false);
  readonly error = signal<string | null>(null);

  init(config: object): void {
    if (this.initialized()) {
      return;
    }

    try {
      this.app = initializeApp(config);
      this.authInstance = getAuth(this.app);
      this.firestoreInstance = getFirestore(this.app);
      this.initialized.set(true);
    } catch (err) {
      this.error.set('Error al inicializar Firebase');
      console.error('Firebase init error', err);
    }
  }

  get auth(): Auth | null {
    return this.authInstance;
  }

  get firestore(): Firestore | null {
    return this.firestoreInstance;
  }
}

