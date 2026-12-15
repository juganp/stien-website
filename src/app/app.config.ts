import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, provideAppInitializer, provideZoneChangeDetection } from '@angular/core';
import {
  TitleStrategy,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withRouterConfig,
} from '@angular/router';

import { routes } from './app.routes';
import { PageMetaStrategy } from './core/page-meta';
import { restoreScrolling } from './core/scrolling';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withComponentInputBinding(),
      // Both off: core/scrolling.ts decides, so that filtering does not jump to the top.
      withInMemoryScrolling({ scrollPositionRestoration: 'disabled', anchorScrolling: 'disabled' }),
      // So choosing the same section link twice scrolls to it again.
      withRouterConfig({ onSameUrlNavigation: 'reload' }),
    ),
    provideAppInitializer(restoreScrolling),
    provideHttpClient(),
    { provide: TitleStrategy, useClass: PageMetaStrategy },
  ],
};
