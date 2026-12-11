import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** "Page not found", or "product not found" when a family no longer exists. */
@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="section">
      <p class="eyebrow">{{ product() ? 'Product not found' : 'Error 404' }}</p>
      <h1>{{ text().title }}</h1>
      <p class="lead">{{ text().body }}</p>
      <div class="button-row">
        <a class="btn btn--primary" routerLink="/catalogue">Browse catalogue</a>
        <a class="btn btn--secondary" [routerLink]="product() ? '/enquiry' : '/'">
          {{ product() ? 'Start an enquiry' : 'Go to homepage' }}
        </a>
      </div>
    </section>
  `,
  styles: `
    section { display: flex; flex-direction: column; align-items: center; gap: 16px; padding-block: 120px; text-align: center; }
    h1 { font-size: clamp(28px, 3vw + 12px, 48px); line-height: 1.2; }
  `,
})
export class NotFoundComponent {
  readonly product = input(false);
  readonly text = computed(() =>
    this.product()
      ? {
          title: 'This product is no longer listed',
          body: 'It may have been replaced or withdrawn. Search the catalogue, or send us an enquiry.',
        }
      : { title: 'Page not found', body: 'The page you were looking for has moved or no longer exists.' },
  );
}
