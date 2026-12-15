import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from './core/services/theme.service';
import { FooterComponent } from './shared/components/footer/footer.component';
import { HeaderComponent } from './shared/components/header/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <a class="visually-hidden skip" href="#main" (click)="skip($event)">Skip to content</a>
    <app-header />
    <main id="main" tabindex="-1">
      <router-outlet />
    </main>
    <app-footer />
  `,
  styles: `
    :host { display: block; }
    .skip:focus { position: fixed; z-index: 30; top: 8px; left: 8px; width: auto; height: auto; clip-path: none; padding: 8px 16px; background: var(--bg-surface); }
    main:focus { outline: none; }
  `,
})
export class AppComponent {
  constructor() {
    inject(ThemeService);
  }

  /** With a <base href>, a bare "#main" link would navigate to the homepage. */
  skip(event: Event): void {
    event.preventDefault();
    document.getElementById('main')?.focus();
  }
}
