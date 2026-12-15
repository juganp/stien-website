import { Component, DestroyRef, ElementRef, HostListener, Injector, afterNextRender, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { NAV_LINKS } from '../../../core/content/company';
import { EnquiryListService } from '../../../core/services/enquiry-list.service';
import { ThemeService } from '../../../core/services/theme.service';
import { EnquiryDrawerComponent } from '../enquiry-drawer/enquiry-drawer.component';
import { SearchPanelComponent } from '../search-panel/search-panel.component';

type Panel = 'menu' | 'search' | 'list';

/** The button that opens each panel, and so gets focus back when it closes. */
const OPENERS: Record<Panel, string> = {
  menu: '[data-test=menu-open]',
  search: '.search-button',
  list: '[data-test=enquiry-list]',
};

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, SearchPanelComponent, EnquiryDrawerComponent],
  templateUrl: './header.component.html',
  // Order matters: the bar's own rules override the shared pill and panel styles.
  styleUrls: ['./header-menu.component.scss', './header.component.scss'],
})
export class HeaderComponent {
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly injector = inject(Injector);
  readonly theme = inject(ThemeService);
  readonly list = inject(EnquiryListService);
  readonly links = NAV_LINKS;

  /** At most one panel is open below the header. */
  readonly open = signal<Panel | null>(null);

  constructor() {
    inject(Router)
      .events.pipe(filter(e => e instanceof NavigationStart), takeUntilDestroyed(inject(DestroyRef)))
      .subscribe(() => this.close());
  }

  toggle(panel: Panel): void {
    this.open.update(current => (current === panel ? null : panel));
    // Search and the list take focus themselves; the menu comes after the whole header in tab order.
    if (this.open() === 'menu') this.focusAfterRender('[data-test=menu-close]');
  }

  /** Closed by the visitor, so focus goes back to where they were. */
  dismiss(): void {
    const panel = this.open();
    if (!panel) return;

    this.close();
    this.focusAfterRender(OPENERS[panel]);
  }

  close(): void {
    this.open.set(null);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.dismiss();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    // composedPath still includes elements that the click itself removed from the page.
    if (!event.composedPath().includes(this.host.nativeElement)) this.close();
  }

  /** Focus goes to `selector`, or to the logo when that button is no longer there. */
  private focusAfterRender(selector: string): void {
    afterNextRender(
      () =>
        (
          this.host.nativeElement.querySelector<HTMLElement>(selector) ??
          this.host.nativeElement.querySelector<HTMLElement>('.brand')
        )?.focus(),
      { injector: this.injector },
    );
  }
}
