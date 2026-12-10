import { Component, computed, inject, input, signal } from '@angular/core';
import { FamilyProduct } from '../../core/models/catalog.model';
import { sizeOf, specificationValue } from '../../core/models/size';
import { EnquiryListService } from '../../core/services/enquiry-list.service';

/** Every size of a family: a table on wider screens, stacked rows on a phone. */
@Component({
  selector: 'app-size-table',
  standalone: true,
  templateUrl: './size-table.component.html',
  styleUrl: './size-table.component.scss',
})
export class SizeTableComponent {
  private readonly list = inject(EnquiryListService);

  readonly familyName = input.required<string>();
  readonly products = input.required<FamilyProduct[]>();
  private readonly quantities = signal<Record<string, number>>({});

  /** The heading of the main column comes from the data: Capacity, Diameter and so on. */
  readonly primaryLabel = computed(
    () => this.products().find(p => p.specifications.length)?.specifications[0].label ?? 'Size',
  );

  readonly rows = computed(() =>
    this.products().map(product => ({
      code: product.code,
      size: sizeOf(product),
      others: product.specifications
        .slice(1)
        .map(s => `${s.label}: ${specificationValue(s)}`)
        .join(' · '),
    })),
  );

  readonly listed = computed(() => new Set(this.list.items().map(item => item.code)));

  enter(code: string, value: string): void {
    this.quantities.update(all => ({ ...all, [code]: Number(value) }));
  }

  /** Adds the size; for one already listed, an entered quantity replaces the old one. */
  add(code: string, size: string): void {
    const quantity = this.quantities()[code];
    if (!this.listed().has(code)) {
      this.list.add({ code, name: this.familyName(), size }, quantity || 1);
    } else if (quantity) {
      this.list.setQuantity(code, quantity);
    }
  }
}
