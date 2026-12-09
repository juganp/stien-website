import { Component } from '@angular/core';
import { OFFERINGS } from '../../../core/content/home';

@Component({
  selector: 'app-offering',
  standalone: true,
  template: `
    <section class="section">
      <div class="wrap">
        <header class="section-head">
          <p class="eyebrow">How we work</p>
          <h2>One manufacturer, two routes</h2>
        </header>
        <div class="cards">
          @for (offering of offerings; track offering.title; let index = $index) {
            <article class="card">
              <p class="eyebrow">0{{ index + 1 }}</p>
              <h3>{{ offering.title }}</h3>
              <p class="lead">{{ offering.body }}</p>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .cards { display: grid; gap: 20px; }
    article { display: flex; flex-direction: column; gap: 18px; border-radius: 24px; }
    h3 { font-size: 28px; line-height: 36px; }
    @media (min-width: 900px) { .cards { grid-template-columns: 1fr 1fr; } article { padding: 40px; } }
  `,
})
export class OfferingComponent {
  readonly offerings = OFFERINGS;
}
