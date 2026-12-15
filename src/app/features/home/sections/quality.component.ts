import { Component } from '@angular/core';
import { QUALITY_CHECKS } from '../../../core/content/home';

@Component({
  selector: 'app-quality',
  standalone: true,
  template: `
    <section class="section section--subtle" id="quality">
      <div class="wrap">
        <header>
          <div>
            <p class="eyebrow">Quality assurance</p>
            <h2>Checked against agreed requirements.</h2>
          </div>
          <div class="muted">
            <p>Materials, dimensions, interfaces, and finishing requirements are checked against the published product
              specification or the custom requirement agreed with the customer.</p>
            <p>If a project needs specific documentation or testing, confirm availability during enquiry.</p>
          </div>
        </header>
        <div class="cards">
          @for (check of checks; track check.title; let index = $index) {
            <article class="card">
              <p class="eyebrow">0{{ index + 1 }}</p>
              <h3>{{ check.title }}</h3>
              <p class="muted">{{ check.body }}</p>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    header { display: grid; gap: 24px; margin-bottom: 36px; }
    header div { display: flex; flex-direction: column; gap: 16px; }
    .cards { display: grid; gap: 12px; }
    article { display: flex; flex-direction: column; gap: 12px; padding: 24px 22px; border-color: transparent; border-radius: 14px; }
    h3 { font-size: 19px; line-height: 26px; }
    @media (min-width: 700px) { .cards { grid-template-columns: 1fr 1fr; } }
    @media (min-width: 1100px) { header { grid-template-columns: 590px 1fr; gap: 80px; } .cards { grid-template-columns: repeat(4, 1fr); } }
  `,
})
export class QualityComponent {
  readonly checks = QUALITY_CHECKS;
}
