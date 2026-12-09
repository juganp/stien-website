import { Component, DestroyRef, inject, output, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { Subject, catchError, debounceTime, distinctUntilChanged, map, of, startWith, switchMap } from 'rxjs';
import { FamilyCard } from '../../../core/models/catalog.model';
import { CatalogService } from '../../../core/services/catalog.service';

type State =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'results'; items: FamilyCard[] }
  | { kind: 'error' };

/** Product search by family name or code, used in the header and the mobile menu. */
@Component({
  selector: 'app-search-panel',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './search-panel.component.html',
  styleUrl: './search-panel.component.scss',
})
export class SearchPanelComponent {
  private readonly catalog = inject(CatalogService);
  private readonly terms = new Subject<string>();

  /** A result or the "see all" link was followed. */
  readonly chosen = output<void>();
  readonly term = signal('');
  readonly state = signal<State>({ kind: 'idle' });

  constructor() {
    this.terms
      .pipe(
        debounceTime(300),
        map(value => value.trim()),
        distinctUntilChanged(),
        switchMap(term =>
          term
            ? this.catalog.families({ search: term, pageSize: 5 }).pipe(
                map((page): State => ({ kind: 'results', items: page.items })),
                catchError(() => of<State>({ kind: 'error' })),
                startWith<State>({ kind: 'loading' }),
              )
            : of<State>({ kind: 'idle' }),
        ),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe(state => this.state.set(state));
  }

  search(value: string): void {
    this.term.set(value.trim());
    this.terms.next(value);
  }
}
