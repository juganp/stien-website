import { Component, DestroyRef, ElementRef, HostListener, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { NAV_LINKS } from '../../../core/content/company';
import { EnquiryListService } from '../../../core/services/enquiry-list.service';
import { ThemeService } from '../../../core/services/theme.service';
import { EnquiryDrawerComponent } from '../enquiry-drawer/enquiry-drawer.component';
import { SearchPanelComponent } from '../search-panel/search-panel.component';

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
  readonly theme = inject(ThemeService);
  readonly list = inject(EnquiryListService);
  readonly links = NAV_LINKS;

  /** At most one panel is open below the header. */
  readonly open = signal<'menu' | 'search' | 'list' | null>(null);

  constructor() {
    inject(Router)
      .events.pipe(filter(e => e instanceof NavigationStart), takeUntilDestroyed(inject(DestroyRef)))
      .subscribe(() => this.close());
  }

  toggle(panel: 'menu' | 'search' | 'list'): void {
    this.open.update(current => (current === panel ? null : panel));
  }

  close(): void {
    this.open.set(null);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    // composedPath still includes elements that the click itself removed from the page.
    if (!event.composedPath().includes(this.host.nativeElement)) this.close();
  }
}
