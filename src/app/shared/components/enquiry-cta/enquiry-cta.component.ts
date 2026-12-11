import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** The closing call to action shared by several pages. */
@Component({
  selector: 'app-enquiry-cta',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="section section--subtle">
      <p class="eyebrow">Start a conversation</p>
      <h2>Have a product or drawing in mind?</h2>
      <p class="lead">Send the essentials now. Product review, specification clarification and quotation can continue by email.</p>
      <div class="button-row">
        <a class="btn btn--primary" routerLink="/enquiry">Start an enquiry</a>
        <a class="btn btn--secondary" routerLink="/catalogue">Browse catalogue</a>
      </div>
    </section>
  `,
  styles: `section { display: flex; flex-direction: column; align-items: center; gap: 24px; text-align: center; }`,
})
export class EnquiryCtaComponent {}
