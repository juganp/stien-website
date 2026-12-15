import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { CatalogService } from '../../core/services/catalog.service';

/** The catalogue download. Absent until VilaiFlow has a published PDF to give. */
@Component({
  selector: 'app-catalogue-pdf-banner',
  standalone: true,
  template: `
    @if (published()) {
      <section class="section" aria-labelledby="catalogue-pdf-title">
        <div class="wrap banner">
          <div class="copy">
            <h2 id="catalogue-pdf-title">Download the product catalogue</h2>
            <p class="muted">The full range as a PDF, without prices, for offline review and procurement files.</p>
            <a class="btn btn--primary" [href]="url">Download PDF</a>
          </div>
          <img src="assets/images/catalogue-cover.webp" alt="" width="160" height="220" loading="lazy">
        </div>
      </section>
    }
  `,
  styles: `
    .section { padding-block: 0 var(--section-space); }
    .banner { display: flex; flex-direction: column; align-items: center; gap: 32px; padding: 32px; border-radius: 20px; background: var(--bg-subtle); }
    .copy { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; align-self: stretch; }
    h2 { font-size: 28px; line-height: 36px; }
    img { flex: none; width: 160px; height: 220px; border: 1px solid var(--border-default); border-radius: 8px; object-fit: cover; }

    @media (min-width: 700px) {
      .banner { flex-direction: row; }
      .copy { flex: 1; }
    }
  `,
})
export class CataloguePdfBannerComponent {
  private readonly catalog = inject(CatalogService);
  readonly url = this.catalog.pdfUrl;
  readonly published = toSignal(this.catalog.pdf().pipe(catchError(() => of(null))), { initialValue: null });
}
