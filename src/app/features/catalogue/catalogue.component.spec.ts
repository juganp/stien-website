import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, TestRequest, provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { CatalogSection, FamilyCard, FamilyPage } from '../../core/models/catalog.model';
import { EnquiryListService } from '../../core/services/enquiry-list.service';
import { CatalogueComponent } from './catalogue.component';

@Component({ standalone: true, template: 'product page' })
class ProductStubComponent {}

const TREE: CatalogSection[] = [{ id: 's1', name: 'General Glassware', sortOrder: 1,
  families: [{ id: 'f1', name: 'Beaker', productCount: 3 }, { id: 'f2', name: 'Funnel', productCount: 1 }] }];

const card = (id: string, name: string, sizeCount = 3): FamilyCard =>
  ({ id, name, sectionName: 'General Glassware', application: null, sizeCount, imageUrl: null });

const result = (items: FamilyCard[], extra: Partial<FamilyPage> = {}): FamilyPage => ({
  items, totalCount: items.length, page: 1, pageSize: 12, totalPages: 1,
  capacities: [{ value: '250 ml', label: '250 ml' }], ...extra,
});

describe('CatalogueComponent', () => {
  let harness: RouterTestingHarness;
  let http: HttpTestingController;

  const element = () => harness.routeNativeElement!;
  const text = () => element().textContent!;
  const router = () => TestBed.inject(Router);
  const families = () => http.expectOne(r => r.url.endsWith('/families'));
  const settle = async () => {
    await harness.fixture.whenStable();
    harness.detectChanges();
  };
  const answer = async (request: TestRequest, body: FamilyPage) => {
    request.flush(body);
    await settle();
  };
  const click = async (label: string) => {
    const target = [...element().querySelectorAll<HTMLElement>('button, a')]
      .find(e => e.textContent!.trim().startsWith(label))!;
    target.click();
    await settle();
  };

  const open = async (url = '/catalogue') => {
    harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url);
    http.expectOne(r => r.url.endsWith('/tree')).flush(TREE);
    http.expectOne(r => r.url.endsWith('/pdf/info')).flush(null, { status: 204, statusText: 'No Content' });
    harness.detectChanges();
  };

  beforeEach(() => {
    localStorage.removeItem('stien-enquiry-list');
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'catalogue', component: CatalogueComponent },
          { path: 'catalogue/:id', component: ProductStubComponent },
        ]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpTestingController);
  });

  it('shows loading, then the families with a count', async () => {
    await open();
    expect(text()).toContain('Loading product families');

    await answer(families(), result([card('f1', 'Beaker'), card('f2', 'Funnel', 1)]));

    expect(text()).toContain('Showing 2 of 2 product families');
    expect(text()).toContain('3 size variants');
    expect(text()).toContain('1 size variant');
    expect(text()).toContain('Image coming soon');
  });

  it('asks for exactly what the address says', async () => {
    await open('/catalogue?search=bk&family=f1&family=f2&capacity=250%20ml');

    const request = families();
    expect(request.request.params.get('search')).toBe('bk');
    expect(request.request.params.getAll('familyId')).toEqual(['f1', 'f2']);
    expect(request.request.params.getAll('capacity')).toEqual(['250 ml']);
    await answer(request, result([card('f1', 'Beaker')]));

    expect(element().querySelector<HTMLInputElement>('input[type=search]')!.value).toBe('bk');
  });

  it('puts a ticked filter in the address and lets its chip remove it', async () => {
    await open();
    await answer(families(), result([card('f1', 'Beaker')]));

    element().querySelector<HTMLInputElement>('input[type=checkbox][value=f1]')!.click();
    await settle();
    expect(router().url).toBe('/catalogue?family=f1');
    await answer(families(), result([card('f1', 'Beaker')]));

    await click('Beaker ✕');
    expect(router().url).toBe('/catalogue');
    await answer(families(), result([card('f1', 'Beaker')]));
  });

  it('puts a typed search in the address', async () => {
    await open();
    await answer(families(), result([]));

    const input = element().querySelector<HTMLInputElement>('input[type=search]')!;
    input.value = 'funnel';
    input.dispatchEvent(new Event('input'));
    await new Promise(resolve => setTimeout(resolve, 400));
    await settle();

    expect(router().url).toBe('/catalogue?search=funnel');
    await answer(families(), result([card('f2', 'Funnel')]));
  });

  it('offers to clear the filters when nothing matches', async () => {
    await open('/catalogue?search=zzz');
    await answer(families(), result([]));
    expect(text()).toContain('No products match');

    await click('Clear filters');

    expect(router().url).toBe('/catalogue');
    await answer(families(), result([card('f1', 'Beaker')]));
  });

  it('retries a failed load with the same search and filters', async () => {
    await open('/catalogue?search=bk&section=s1');
    families().flush('down', { status: 503, statusText: 'Unavailable' });
    await settle();
    expect(text()).toContain('Catalogue unavailable');

    await click('Retry');

    const request = families();
    expect(request.request.params.get('search')).toBe('bk');
    expect(request.request.params.getAll('sectionId')).toEqual(['s1']);
    await answer(request, result([card('f1', 'Beaker')]));
    expect(text()).toContain('Beaker');
  });

  it('adds the next page below the first', async () => {
    await open();
    await answer(families(), result([card('f1', 'Beaker')], { totalCount: 2, totalPages: 2 }));

    await click('Load more products');
    const request = families();
    expect(request.request.params.get('page')).toBe('2');
    await answer(request, result([card('f2', 'Funnel')], { totalCount: 2, page: 2, totalPages: 2 }));

    expect(text()).toContain('Showing 2 of 2 product families');
    expect(text()).not.toContain('Load more products');
  });

  it('keeps what is shown when loading more fails, and can try again', async () => {
    await open();
    await answer(families(), result([card('f1', 'Beaker')], { totalCount: 2, totalPages: 2 }));
    await click('Load more products');
    families().flush('down', { status: 503, statusText: 'Unavailable' });
    await settle();

    expect(text()).toContain('Beaker');
    expect(text()).toContain('Could not load more');
    await click('Load more products');
    await answer(families(), result([card('f2', 'Funnel')], { totalCount: 2, page: 2, totalPages: 2 }));
  });

  it('adds a single-size family straight to the enquiry list', async () => {
    await open();
    await answer(families(), result([card('f2', 'Funnel', 1)]));

    await click('Add to enquiry');
    http.expectOne(r => r.url.endsWith('/families/f2')).flush({
      id: 'f2', name: 'Funnel', description: null, section: { id: 's1', name: 'General' }, application: null,
      products: [{ id: 'p', code: 'FN-75', name: 'Funnel 75 mm', brand: null, imageUrl: null,
        specifications: [{ label: 'Diameter', value: '75', unit: 'mm' }] }],
    });
    await settle();

    expect(TestBed.inject(EnquiryListService).items())
      .toEqual([{ code: 'FN-75', name: 'Funnel', size: '75 mm', quantity: 1 }]);
    expect(text()).toContain('Added');
  });

  it('sends a family with several sizes to its size table', async () => {
    await open();
    await answer(families(), result([card('f1', 'Beaker', 3)]));

    await click('Add to enquiry');

    expect(router().url).toBe('/catalogue/f1#sizes');
    expect(TestBed.inject(EnquiryListService).count()).toBe(0);
  });

  it('keeps focus inside the filter sheet and returns it to the Filters button', async () => {
    await open();
    await answer(families(), result([card('f1', 'Beaker')]));
    const opener = element().querySelector<HTMLButtonElement>('.filters-button')!;

    opener.focus();
    opener.click();
    await settle();
    const sheet = element().querySelector('.sheet')!;
    expect(sheet.matches(':modal')).toBeTrue();
    expect(sheet.contains(document.activeElement)).toBeTrue();

    await click('Close');
    expect(element().querySelector('.sheet')).toBeNull();
    expect(document.activeElement).toBe(opener);
  });
});
