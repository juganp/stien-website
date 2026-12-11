import { HttpErrorResponse } from '@angular/common/http';
import { Component, ElementRef, computed, inject, input, linkedSignal, signal, viewChild } from '@angular/core';
import { toObservable, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, combineLatest, map, of, startWith, switchMap } from 'rxjs';
import { FamilyDetail } from '../../core/models/catalog.model';
import { sizeOf } from '../../core/models/size';
import { PageMeta, SITE_NAME } from '../../core/page-meta';
import { CatalogService } from '../../core/services/catalog.service';
import { EnquiryListService } from '../../core/services/enquiry-list.service';
import { EnquiryCtaComponent } from '../../shared/components/enquiry-cta/enquiry-cta.component';
import { NotFoundComponent } from '../../shared/components/not-found/not-found.component';
import { SizeTableComponent } from './size-table.component';

type State = { status: 'loading' | 'missing' | 'error' } | { status: 'ready'; family: FamilyDetail };

/** One product family: pick a size, read about it, and add sizes to the enquiry list. */
@Component({
  selector: 'app-product',
  standalone: true,
  imports: [RouterLink, EnquiryCtaComponent, NotFoundComponent, SizeTableComponent],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss', './product-media.component.scss'],
})
export class ProductComponent {
  private readonly catalog = inject(CatalogService);
  private readonly list = inject(EnquiryListService);
  private readonly page = inject(PageMeta);

  /** The family id from the address. */
  readonly id = input.required<string>();
  private readonly retries = signal(0);
  readonly state = signal<State>({ status: 'loading' });
  readonly family = computed(() => {
    const state = this.state();
    return state.status === 'ready' ? state.family : null;
  });

  /** Starts at the first size, and again whenever another family is shown. */
  readonly selectedCode = linkedSignal(() => this.family()?.products[0].code);
  readonly selected = computed(() => this.family()?.products.find(p => p.code === this.selectedCode()));
  readonly sizes = computed(() => this.family()?.products.map(p => ({ code: p.code, label: sizeOf(p) })) ?? []);
  readonly selectedSize = computed(() => this.sizes().find(s => s.code === this.selectedCode())?.label ?? '');
  readonly isListed = computed(() => this.list.items().some(i => i.code === this.selectedCode()));

  /** Sizes that look alike share a picture, so thumbnails are the distinct ones. */
  readonly pictures = computed(() => {
    const seen = new Map<string, string>();
    for (const product of this.family()?.products ?? []) {
      if (product.imageUrl && !seen.has(product.imageUrl)) seen.set(product.imageUrl, product.code);
    }
    return [...seen].map(([url, code]) => ({ url, code }));
  });

  private readonly zoom = viewChild<ElementRef<HTMLDialogElement>>('zoom');

  constructor() {
    combineLatest([toObservable(this.id), toObservable(this.retries)])
      .pipe(
        switchMap(([id]) =>
          this.catalog.family(id).pipe(
            map((family): State => ({ status: 'ready', family })),
            catchError((error: HttpErrorResponse) =>
              // An address that is not an id at all is also simply not found.
              of<State>({ status: error.status === 404 ? 'missing' : 'error' }),
            ),
            startWith<State>({ status: 'loading' }),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe(state => this.show(state));
  }

  add(): void {
    const family = this.family();
    const product = this.selected();
    if (family && product && !this.isListed()) {
      this.list.add({ code: product.code, name: family.name, size: this.selectedSize() });
    }
  }

  retry(): void {
    this.retries.update(n => n + 1);
  }

  openZoom(): void {
    this.zoom()?.nativeElement.showModal();
  }

  private show(state: State): void {
    this.state.set(state);
    if (state.status === 'ready') {
      this.page.show(`${state.family.name} | ${SITE_NAME}`, state.family.description);
    } else if (state.status === 'missing') {
      this.page.show(`Product not found | ${SITE_NAME}`, null, false);
    }
  }
}
