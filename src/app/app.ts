import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="min-h-screen flex flex-col bg-gray-50">
      <!-- Header -->
      <header class="bg-primary text-white shadow-lg">
        <div class="container mx-auto px-4 py-4">
          <h1 class="text-2xl font-bold">🏓 PingPong Sessions</h1>
        </div>
      </header>
      
      <!-- Main Content -->
      <main class="flex-1 container mx-auto px-4 py-8">
        <router-outlet />
      </main>
      
      <!-- Footer -->
      <footer class="bg-gray-800 text-white text-center py-4">
        <p class="text-sm">© {{ currentYear }} PingPong Sessions</p>
      </footer>
    </div>
  `
})
export class App {
  currentYear = new Date().getFullYear();
}
