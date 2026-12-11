import {
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  Injector,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { Subject, Subscription, catchError, combineLatest, debounceTime, map, of, startWith, switchMap } from 'rxjs';
import { FamilyCard, FamilyQuery } from '../../core/models/catalog.model';
import { CatalogService } from '../../core/services/catalog.service';
import { EnquiryCtaComponent } from '../../shared/components/enquiry-cta/enquiry-cta.component';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { CataloguePdfBannerComponent } from './catalogue-pdf-banner.component';
import { FilterKind, FilterPanelComponent, Selected } from './filter-panel.component';

interface Filters extends Selected {
  search: string;
}

interface Results {
  status: 'loading' | 'ready' | 'error';
  items: FamilyCard[];
  total: number;
  page: number;
  totalPages: number;
  more: 'idle' | 'loading' | 'failed';
}

const PAGE_SIZE = 12;
const EMPTY: Results = { status: 'loading', items: [], total: 0, page: 1, totalPages: 1, more: 'idle' };

function read(params: ParamMap): Filters {
  return {
    search: params.get('search') ?? '',
    section: params.getAll('section'),
    family: params.getAll('family'),
    capacity: params.getAll('capacity'),
  };
}

function queryFor(filters: Filters, page: number): FamilyQuery {
  return {
    search: filters.search,
    sectionId: filters.section,
    familyId: filters.family,
    capacity: filters.capacity,
    page,
    pageSize: PAGE_SIZE,
  };
}

/** The catalogue. The address holds the search and filters, so a view can be shared or revisited. */
@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [RouterLink, EnquiryCtaComponent, ProductCardComponent, FilterPanelComponent, CataloguePdfBannerComponent],
  templateUrl: './catalogue.component.html',
  styleUrl: './catalogue.component.scss',
})
export class CatalogueComponent {
  private readonly catalog = inject(CatalogService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyed = inject(DestroyRef);
  private readonly typed = new Subject<string>();
  private readonly retries = signal(0);
  private loadingMore?: Subscription;

  readonly filters = toSignal(this.route.queryParamMap.pipe(map(read)), {
    initialValue: read(this.route.snapshot.queryParamMap),
  });
  readonly tree = toSignal(this.catalog.tree().pipe(catchError(() => of([]))), { initialValue: [] });
  readonly results = signal<Results>(EMPTY);
  private readonly offered = signal<string[]>([]);
  /** The phone and tablet filter sheet. */
  readonly sheetOpen = signal(false);
  private readonly sheet = viewChild<ElementRef<HTMLDialogElement>>('sheet');
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly injector = inject(Injector);

  /** A ticked capacity stays listed even if the current results no longer offer it. */
  readonly capacities = computed(() => [...new Set([...this.offered(), ...this.filters().capacity])]);

  readonly chips = computed(() => {
    const names = new Map<string, string>();
    for (const section of this.tree()) {
      names.set(section.id, section.name);
      for (const family of section.families) names.set(family.id, family.name);
    }
    const filters = this.filters();
    return (['section', 'family', 'capacity'] as const).flatMap(kind =>
      filters[kind].map(value => ({ kind, value, label: names.get(value) ?? (kind === 'capacity' ? value : 'Category') })),
    );
  });

  constructor() {
    // A modal dialog keeps keyboard focus inside the sheet.
    effect(() => this.sheet()?.nativeElement.showModal());


    combineLatest([toObservable(this.filters), toObservable(this.retries)])
      .pipe(
        switchMap(([filters]) => {
          this.loadingMore?.unsubscribe();
          return this.catalog.families(queryFor(filters, 1)).pipe(
            map(page => ({ page })),
            catchError(() => of({ page: null })),
            startWith(undefined),
          );
        }),
        takeUntilDestroyed(),
      )
      .subscribe(answer => {
        if (!answer) {
          this.results.set(EMPTY);
        } else if (!answer.page) {
          this.results.set({ ...EMPTY, status: 'error' });
        } else {
          const { items, totalCount, page, totalPages, capacities } = answer.page;
          this.offered.set(capacities.map(c => c.value));
          this.results.set({ status: 'ready', items, total: totalCount, page, totalPages, more: 'idle' });
        }
      });

    this.typed
      .pipe(debounceTime(300), takeUntilDestroyed())
      .subscribe(search => this.show({ ...this.filters(), search: search.trim() }, true));
  }

  search(value: string): void {
    this.typed.next(value);
  }

  toggle({ kind, value }: { kind: FilterKind; value: string }): void {
    const filters = this.filters();
    const values = filters[kind].includes(value) ? filters[kind].filter(v => v !== value) : [...filters[kind], value];
    this.show({ ...filters, [kind]: values });
  }

  clear(): void {
    this.show({ search: '', section: [], family: [], capacity: [] });
  }

  retry(): void {
    this.retries.update(n => n + 1);
  }

  loadMore(): void {
    const current = this.results();
    this.results.set({ ...current, more: 'loading' });
    this.loadingMore = this.catalog
      .families(queryFor(this.filters(), current.page + 1))
      .pipe(takeUntilDestroyed(this.destroyed))
      .subscribe({
        next: page =>
          this.results.set({
            ...current,
            items: [...current.items, ...page.items],
            total: page.totalCount,
            page: page.page,
            totalPages: page.totalPages,
            more: 'idle',
          }),
        error: () => this.results.set({ ...current, more: 'failed' }),
      });
  }

  @HostListener('document:keydown.escape')
  closeSheet(): void {
    if (!this.sheetOpen()) return;

    this.sheetOpen.set(false);
    afterNextRender(() => this.host.nativeElement.querySelector<HTMLElement>('.filters-button')?.focus(), {
      injector: this.injector,
    });
  }

  private show(filters: Filters, replaceUrl = false): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { ...filters, search: filters.search || null },
      replaceUrl,
    });
  }
}
