import { Component, input } from '@angular/core';
import { STANDARDS, Standard } from '../../../core/content/home';

@Component({
  selector: 'app-standards',
  standalone: true,
  template: `
    @if (standards().length) {
      <section class="section">
        <div class="wrap">
          <header class="section-head">
            <p class="eyebrow">Applicable standards</p>
            <h2>What our products are designed to meet</h2>
          </header>
          <ul role="list">
            @for (standard of standards(); track standard.name) {
              <li>
                <strong>{{ standard.name }}</strong>
                <span class="muted">{{ standard.covers }}</span>
                <span class="muted">{{ standard.appliesTo }}</span>
              </li>
            }
          </ul>
          <p class="muted">Products are designed to meet the named requirements. Stien is not certified to these standards.</p>
        </div>
      </section>
    }
  `,
  styles: `
    ul { margin-bottom: 24px; }
    li { display: grid; gap: 8px 24px; padding: 16px 0; border-bottom: 1px solid var(--border-soft); }
    @media (min-width: 700px) { li { grid-template-columns: 1fr 1fr 1fr; } }
  `,
})
export class StandardsComponent {
  readonly standards = input<Standard[]>(STANDARDS);
}
