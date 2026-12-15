import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY } from '../../../core/content/company';

@Component({
  selector: 'app-contact-block',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="section" id="contact">
      <div class="wrap">
        <header class="section-head">
          <p class="eyebrow">Contact</p>
          <h2>Talk to us</h2>
        </header>
        <address>
          <div class="card"><p class="eyebrow">Phone</p><a [href]="company.phoneLink">{{ company.phone }}</a></div>
          <div class="card"><p class="eyebrow">Sales</p><a [href]="'mailto:' + company.salesEmail">{{ company.salesEmail }}</a></div>
          <div class="card"><p class="eyebrow">Support</p><a [href]="'mailto:' + company.supportEmail">{{ company.supportEmail }}</a></div>
          <div class="card"><p class="eyebrow">Address</p><p>{{ company.addressLines.join(', ') }}</p></div>
        </address>
        <a class="btn btn--primary" routerLink="/enquiry">Start an enquiry</a>
      </div>
    </section>
  `,
  styles: `
    address { display: grid; gap: 12px; margin-bottom: 24px; font-style: normal; }
    .card { display: flex; flex-direction: column; gap: 8px; padding: 20px; overflow-wrap: anywhere; }
    .card a { color: var(--text-primary); }
    @media (max-width: 699px) { .btn { width: 100%; } }
    @media (min-width: 700px) { address { grid-template-columns: 1fr 1fr; gap: 16px; } }
    @media (min-width: 1100px) { address { grid-template-columns: repeat(4, 1fr); } }
  `,
})
export class ContactBlockComponent {
  readonly company = COMPANY;
}
