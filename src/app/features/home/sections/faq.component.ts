import { Component, input } from '@angular/core';
import { FAQ, Question } from '../../../core/content/home';

@Component({
  selector: 'app-faq',
  standalone: true,
  template: `
    @if (questions().length) {
      <section class="section">
        <div class="wrap">
          <header class="section-head">
            <p class="eyebrow">Before you order</p>
            <h2>Procurement questions</h2>
          </header>
          @for (item of questions(); track item.question; let first = $first) {
            <details [open]="first">
              <summary>{{ item.question }}</summary>
              <p class="muted">{{ item.answer }}</p>
            </details>
          }
        </div>
      </section>
    }
  `,
  styles: `
    details { padding: 16px 0; border-bottom: 1px solid var(--border-soft); }
    summary { font-weight: 600; cursor: pointer; }
    p { margin-top: 8px; max-width: 70ch; }
  `,
})
export class FaqComponent {
  readonly questions = input<Question[]>(FAQ);
}
