import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { TitleStrategy, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app.routes';
import { PageMetaStrategy } from './page-meta';

describe('page titles and descriptions', () => {
  let harness: RouterTestingHarness;

  const title = () => TestBed.inject(Title).getTitle();
  const content = (name: string) => TestBed.inject(Meta).getTag(`name="${name}"`)?.content;
  const canonical = () => document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: TitleStrategy, useClass: PageMetaStrategy },
      ],
    });
    harness = await RouterTestingHarness.create();
  });

  it('names and describes each page, with its own canonical address', async () => {
    await harness.navigateByUrl('/catalogue?search=flask');

    expect(title()).toBe('Catalogue | Stien Glassware and Equipments');
    expect(content('description')).toBe('Explore the product range. Search by product name or code and narrow by category.');
    expect(canonical()).toBe('https://stienglassware.com/catalogue');
    expect(content('robots')).toBe('index, follow');
  });

  it('restores the homepage details after leaving another page', async () => {
    await harness.navigateByUrl('/privacy');
    await harness.navigateByUrl('/');

    expect(title()).toBe('Stien Glassware and Equipments | Laboratory glassware since 2000');
    expect(content('description')).toContain('teaching, research and industrial laboratories');
    expect(canonical()).toBe('https://stienglassware.com/');
  });

  it('keeps unknown addresses out of search results', async () => {
    await harness.navigateByUrl('/no-such-page');
    expect(title()).toBe('Page not found | Stien Glassware and Equipments');
    expect(content('robots')).toBe('noindex');

    await harness.navigateByUrl('/custom-glassware');
    expect(content('robots')).toBe('index, follow');
  });

  it('names a product page after its family', async () => {
    await harness.navigateByUrl('/catalogue/abc');
    TestBed.inject(HttpTestingController)
      .expectOne(r => r.url.endsWith('/families/abc'))
      .flush({
        id: 'abc', name: 'Conical flasks', description: 'Narrow-neck flasks for mixing and titration.',
        section: { id: 's', name: 'General' }, application: null,
        products: [{ id: 'p', code: 'SG-CF-100', name: 'Conical flask 100 ml', brand: null, imageUrl: null, specifications: [] }],
      });

    expect(title()).toBe('Conical flasks | Stien Glassware and Equipments');
    expect(content('description')).toBe('Narrow-neck flasks for mixing and titration.');
    expect(canonical()).toBe('https://stienglassware.com/catalogue/abc');
  });

  it('keeps a withdrawn product out of search results', async () => {
    await harness.navigateByUrl('/catalogue/gone');
    TestBed.inject(HttpTestingController)
      .expectOne(r => r.url.endsWith('/families/gone'))
      .flush(null, { status: 404, statusText: 'Not Found' });

    expect(content('robots')).toBe('noindex');
  });
});
