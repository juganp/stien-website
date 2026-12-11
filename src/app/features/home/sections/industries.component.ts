import { Component } from '@angular/core';
import { INDUSTRIES } from '../../../core/content/home';

@Component({
  selector: 'app-industries',
  standalone: true,
  template: `
    <section class="section" id="industries">
      <div class="wrap">
        <header class="section-head">
          <p class="eyebrow">Industries &amp; users</p>
          <h2>Built for teaching, research and process laboratories.</h2>
        </header>
        <div class="cards">
          @for (industry of industries; track industry.title; let index = $index) {
            <article class="card">
              <p class="eyebrow">0{{ index + 1 }}</p>
              <h3>{{ industry.title }}</h3>
              <p class="muted">{{ industry.uses }}<br>{{ industry.start }}</p>
            </article>
          }
        </div>
        <div class="card guide">
          <p class="eyebrow">Choose your route</p>
          <p class="muted">Browse the catalogue for standard products. For custom laboratory glassware, send a drawing
            or describe the requirement to begin a feasibility discussion.</p>
        </div>
      </div>
    </section>
  `,
  styles: `
    h2 { max-width: 24ch; }
    .cards { display: grid; gap: 16px; margin-bottom: 32px; }
    article { display: flex; flex-direction: column; gap: 14px; }
    .guide { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 32px; background: var(--bg-subtle); }
    .guide .muted { flex: 1 1 320px; }
    @media (min-width: 900px) { .cards { grid-template-columns: repeat(3, 1fr); } }
  `,
})
export class IndustriesComponent {
  readonly industries = INDUSTRIES;
}
