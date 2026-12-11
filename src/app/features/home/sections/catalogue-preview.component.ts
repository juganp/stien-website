import { ViewportScroller } from '@angular/common';
import { Component, DestroyRef, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { CatalogService } from '../../../core/services/catalog.service';

@Component({
  selector: 'app-catalogue-preview',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './catalogue-preview.component.html',
  styleUrl: './catalogue-preview.component.scss',
})
export class CataloguePreviewComponent {
  /** Undefined while loading; empty when there is nothing to show or the catalogue is unreachable. */
  readonly families = toSignal(
    inject(CatalogService)
      .families({ featured: true, pageSize: 4 })
      .pipe(
        map(page => page.items),
        catchError(() => of([])),
      ),
  );

  constructor() {
    this.keepLinkedSectionInView();
  }

  /**
   * This section's height is only known once the catalogue answers, which moves everything
   * below it. A visitor who followed a link to one of those sections is scrolled there again,
   * unless they have started moving around themselves.
   */
  private keepLinkedSectionInView(): void {
    const router = inject(Router);
    const scroller = inject(ViewportScroller);
    const inputs = ['wheel', 'touchstart', 'keydown', 'mousedown'];
    let moved = false;
    const noteInput = () => (moved = true);

    inputs.forEach(type => window.addEventListener(type, noteInput, { passive: true }));
    inject(DestroyRef).onDestroy(() => inputs.forEach(type => window.removeEventListener(type, noteInput)));

    effect(() => {
      if (this.families() === undefined) return;
      const fragment = router.parseUrl(router.url).fragment;
      if (fragment && !moved) requestAnimationFrame(() => scroller.scrollToAnchor(fragment));
    });
  }
}
