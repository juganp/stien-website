import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FABRICATION_STEPS } from '../../../core/content/home';

@Component({
  selector: 'app-fabrication-process',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="section section--brand">
      <div class="wrap">
        <header class="section-head">
          <p class="eyebrow">Custom fabrication</p>
          <h2>From requirement to finished glassware</h2>
          <p class="lead">For laboratory and research-related glassware, the first step is an enquiry. Detailed review
            and coordination can continue by email.</p>
        </header>
        <ol role="list">
          @for (step of steps; track step.title; let index = $index) {
            <li>
              <span class="tile"><svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="step.icon"/></svg></span>
              <span><small>0{{ index + 1 }}</small>{{ step.title }}</span>
            </li>
          }
        </ol>
        <a class="btn btn--secondary" routerLink="/custom-glassware">Explore custom lab glassware</a>
      </div>
    </section>
  `,
  styles: `
    ol { display: grid; gap: 16px; margin-bottom: 28px; list-style: none; }
    li { display: flex; align-items: center; gap: 12px; padding: 12px; border: 1px solid rgb(255 255 255 / 24%); border-radius: 16px; background: rgb(255 255 255 / 10%); font-weight: 600; }
    small { display: block; font-weight: 400; }
    .tile { display: grid; flex: none; place-items: center; width: 44px; height: 44px; border-radius: 14px; background: #f7f6f2; color: #5450a4; }
    svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
    @media (min-width: 700px) { ol { grid-template-columns: repeat(3, 1fr); } }
    @media (min-width: 1200px) { ol { grid-template-columns: repeat(6, 1fr); } }
  `,
})
export class FabricationProcessComponent {
  readonly steps = FABRICATION_STEPS;
}
