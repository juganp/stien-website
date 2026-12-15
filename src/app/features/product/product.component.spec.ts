import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { FamilyDetail } from '../../core/models/catalog.model';
import { EnquiryListService } from '../../core/services/enquiry-list.service';
import { ProductComponent } from './product.component';

const size = (code: string, value: string, imageUrl: string | null, extra: [string, string][] = []) => ({
  id: code, code, name: `Beaker ${value}`, brand: null, imageUrl,
  specifications: [{ label: 'Capacity', value, unit: 'ml' }, ...extra.map(([label, v]) => ({ label, value: v, unit: null }))],
});

const BEAKER: FamilyDetail = {
  id: 'f1', name: 'Beaker Low Form', description: 'Low form beakers with spout.',
  section: { id: 's1', name: 'General Glassware' }, application: 'Heating and mixing',
  products: [
    size('BK-100', '100', 'http://api/img/a', [['Material', 'Borosilicate 3.3']]),
    size('BK-250', '250', 'http://api/img/b'),
    size('BK-500', '500', null),
  ],
};

describe('ProductComponent', () => {
  let harness: RouterTestingHarness;
  let http: HttpTestingController;

  const element = () => harness.routeNativeElement!;
  const text = () => element().textContent!.replace(/\s+/g, ' ');
  const list = () => TestBed.inject(EnquiryListService);
  const settle = async () => {
    await harness.fixture.whenStable();
    harness.detectChanges();
  };
  const click = async (selector: string) => {
    element().querySelector<HTMLElement>(selector)!.click();
    await settle();
  };
  const open = async (family: FamilyDetail | number = BEAKER) => {
    harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/catalogue/f1');
    const request = http.expectOne(r => r.url.endsWith('/families/f1'));
    if (typeof family === 'number') request.flush('no', { status: family, statusText: 'x' });
    else request.flush(family);
    await settle();
  };

  beforeEach(() => {
    localStorage.removeItem('stien-enquiry-list');
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'catalogue/:id', component: ProductComponent }], withComponentInputBinding()),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpTestingController);
  });

  it('builds the size table columns from the specification labels', async () => {
    await open();

    const headers = [...element().querySelectorAll('thead th')].map(th => th.textContent!.trim());
    expect(headers).toEqual(['Cat. no.', 'Capacity', 'Specifications', 'Quantity', 'Add to enquiry']);
    const first = [...element().querySelectorAll('tbody tr:first-child td, tbody tr:first-child th')]
      .map(c => c.textContent!.trim());
    expect(first.slice(0, 3)).toEqual(['BK-100', '100 ml', 'Material: Borosilicate 3.3']);
  });

  it('shows the way back: catalogue, section, family', async () => {
    await open();

    const crumbs = element().querySelector('nav[aria-label=Breadcrumb]')!.textContent!.replace(/\s+/g, ' ').trim();
    expect(crumbs).toBe('Catalogue / General Glassware / Beaker Low Form');
  });

  it('changes the code and picture when another size is chosen', async () => {
    await open();
    expect(text()).toContain('Selected variant code · BK-100');
    expect(element().querySelector<HTMLImageElement>('.media .main img')!.src).toContain('/img/a');

    await click('[data-test="size-BK-250"]');

    expect(text()).toContain('Selected variant code · BK-250');
    expect(element().querySelector<HTMLImageElement>('.media .main img')!.src).toContain('/img/b');
    expect(element().querySelector('[data-test="sticky-add"]')!.textContent).toContain('Add 250 ml to enquiry list');
  });

  it('says the image is coming when a size has none', async () => {
    await open();
    await click('[data-test="size-BK-500"]');

    expect(element().querySelector('.media')!.textContent).toContain('Image coming soon');
  });

  it('adds the selected size from the top button', async () => {
    await open();
    await click('[data-test="size-BK-250"]');
    await click('[data-test="add-selected"]');

    expect(list().items()).toEqual([{ code: 'BK-250', name: 'Beaker Low Form', size: '250 ml', quantity: 1 }]);
  });

  it('adds a row with its quantity, and a new quantity replaces it', async () => {
    await open();
    const row = () => element().querySelector('tbody tr:nth-child(2)')!;
    const enter = (value: string) => {
      const input = row().querySelector('input')!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
    };

    enter('12');
    await click('tbody tr:nth-child(2) button');
    expect(list().items()[0].quantity).toBe(12);
    expect(row().textContent).toContain('Added');

    enter('3');
    await click('tbody tr:nth-child(2) button');
    expect(list().items()[0].quantity).toBe(3);
    expect(list().count()).toBe(1);
  });

  it('hides the rows it has nothing for', async () => {
    await open({ ...BEAKER, description: null, application: null });

    expect(element().querySelector('details')).toBeNull();
  });

  it('shows product-not-found for an unknown family', async () => {
    await open(404);

    expect(text()).toContain('This product is no longer listed');
  });

  it('offers a retry when the catalogue cannot be reached', async () => {
    await open(503);
    expect(text()).toContain('Catalogue unavailable');

    await click('[data-test="retry"]');
    http.expectOne(r => r.url.endsWith('/families/f1')).flush(BEAKER);
    await settle();

    expect(text()).toContain('Beaker Low Form');
  });
});
