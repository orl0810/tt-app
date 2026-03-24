import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t bg-white">
      <div class="container mx-auto px-4 py-4 text-xs text-gray-500">
        © {{ currentYear }} PingPong Sessions
      </div>
    </footer>
  `
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
 
}

