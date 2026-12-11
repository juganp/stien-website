import { Component } from '@angular/core';
import { CONTEXT_FACTS } from '../../../core/content/home';

@Component({
  selector: 'app-context-strip',
  standalone: true,
  template: `
    <section class="section--subtle" aria-label="At a glance">
      <dl class="wrap">
        @for (fact of facts; track fact.label) {
          <div>
            <dt class="eyebrow">{{ fact.label }}</dt>
            <dd>{{ fact.value }}</dd>
          </div>
        }
      </dl>
    </section>
  `,
  styles: `
    section { padding: 30px var(--gutter); }
    dl { display: grid; grid-template-columns: 1fr 1fr; gap: 24px 16px; }
    dd { margin-top: 6px; font-size: 17px; }
    @media (min-width: 1100px) { dl { grid-template-columns: repeat(4, 1fr); } }
  `,
})
export class ContextStripComponent {
  readonly facts = CONTEXT_FACTS;
}
