import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

const SITE = 'https://stienglassware.com';
export const SITE_NAME = 'Stien Glassware and Equipments';
export const SITE_DESCRIPTION =
  'Stien Glassware and Equipments supplies teaching, research and industrial laboratories with catalogue products and custom laboratory glassware. Manufacturing in Tirunelveli, Tamil Nadu since 2000.';

/** What search engines and browser tabs are told about the page on screen. */
@Injectable({ providedIn: 'root' })
export class PageMeta {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  show(title: string, description?: string | null, listed = true): void {
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description || SITE_DESCRIPTION });
    this.meta.updateTag({ name: 'robots', content: listed ? 'index, follow' : 'noindex' });
  }

  /** Filters and anchors do not make a different page, so they are left out. */
  canonical(url: string): void {
    let link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'canonical';
      this.document.head.appendChild(link);
    }
    link.href = SITE + url.split(/[?#]/)[0];
  }
}

/** Applies the title and `data` of the route. A route without a title describes itself. */
@Injectable({ providedIn: 'root' })
export class PageMetaStrategy extends TitleStrategy {
  private readonly page = inject(PageMeta);

  override updateTitle(state: RouterStateSnapshot): void {
    let route = state.root;
    while (route.firstChild) route = route.firstChild;

    this.page.canonical(state.url);
    const title = this.buildTitle(state);
    if (title) this.page.show(title, route.data['description'], !route.data['unlisted']);
  }
}
