import { Component } from '@angular/core';
import { HERITAGE } from '../../../core/content/home';

@Component({
  selector: 'app-heritage',
  standalone: true,
  template: `
    <section class="section section--subtle">
      <div class="wrap">
        <header class="section-head">
          <p class="eyebrow">Our heritage</p>
          <h2>25+ years of manufacturing in Tirunelveli</h2>
        </header>
        <ol role="list">
          @for (milestone of milestones; track milestone.year) {
            <li>
              <h3>{{ milestone.year }}</h3>
              <p class="muted">{{ milestone.text }}</p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: `
    ol { list-style: none; }
    li { display: grid; grid-template-columns: 72px 1fr; gap: 16px; padding: 16px 0; border-bottom: 1px solid var(--border-default); }
    h3 { color: var(--text-brand); font-size: 28px; }
    @media (min-width: 700px) { li { grid-template-columns: 120px 1fr; gap: 48px; align-items: center; } }
  `,
})
export class HeritageComponent {
  readonly milestones = HERITAGE;
}
