import { ViewportScroller } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter, withInMemoryScrolling, withRouterConfig } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }),
      // So choosing the same section link twice scrolls to it again.
      withRouterConfig({ onSameUrlNavigation: 'reload' }),
    ),
    // Keeps section links clear of the sticky header.
    provideAppInitializer(() => inject(ViewportScroller).setOffset([0, 104])),
    provideHttpClient(),
  ],
};
