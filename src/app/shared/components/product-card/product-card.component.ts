import { Component, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FamilyCard } from '../../../core/models/catalog.model';
import { sizeOf } from '../../../core/models/size';
import { CatalogService } from '../../../core/services/catalog.service';
import { EnquiryListService } from '../../../core/services/enquiry-list.service';

/** A product family in the catalogue grid. */
@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
  private readonly catalog = inject(CatalogService);
  private readonly list = inject(EnquiryListService);
  private readonly router = inject(Router);

  readonly family = input.required<FamilyCard>();
  readonly status = signal<'idle' | 'adding' | 'added' | 'failed'>('idle');

  /** One size is added here and now; with several, the visitor picks on the product page. */
  add(): void {
    const family = this.family();
    if (family.sizeCount !== 1) {
      void this.router.navigate(['/catalogue', family.id], { fragment: 'sizes' });
      return;
    }

    this.status.set('adding');
    this.catalog.family(family.id).subscribe({
      next: detail => {
        const [product] = detail.products;
        this.list.add({ code: product.code, name: detail.name, size: sizeOf(product) });
        this.status.set('added');
      },
      error: () => this.status.set('failed'),
    });
  }
}
