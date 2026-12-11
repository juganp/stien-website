import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { EnquiryListService } from '../../core/services/enquiry-list.service';
import { EnquiryComponent } from './enquiry.component';

describe('EnquiryComponent', () => {
  let harness: RouterTestingHarness;
  let http: HttpTestingController;
  let list: EnquiryListService;

  const element = () => harness.routeNativeElement!;
  const text = () => element().textContent!.replace(/\s+/g, ' ');
  const field = <T extends HTMLElement = HTMLInputElement>(name: string) =>
    element().querySelector<T>(`[data-test="${name}"]`)!;
  const settle = async () => {
    await harness.fixture.whenStable();
    harness.detectChanges();
  };
  const type = (name: string, value: string) => {
    const input = field(name);
    input.value = value;
    input.dispatchEvent(new Event(input.tagName === 'SELECT' ? 'change' : 'input'));
    input.dispatchEvent(new Event('blur'));
  };
  const click = async (name: string) => {
    field<HTMLElement>(name).click();
    await settle();
  };
  const post = () => http.expectOne(r => r.method === 'POST' && r.url.endsWith('/api/public/enquiries'));
  const open = async (url = '/enquiry') => {
    harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url);
    await settle();
  };
  const fillContact = () => {
    type('name', 'Asha');
    type('email', 'asha@example.com');
  };

  beforeEach(() => {
    localStorage.removeItem('stien-enquiry-list');
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'enquiry', component: EnquiryComponent }], withComponentInputBinding()),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpTestingController);
    list = TestBed.inject(EnquiryListService);
  });

  afterEach(() => http.verify());

  const withBeaker = () => list.add({ code: 'BK-250', name: 'Beaker', size: '250 ml' }, 2);

  it('starts as a product enquiry and points to the catalogue when nothing is listed', async () => {
    await open();

    expect(field('type-Products').getAttribute('aria-pressed')).toBe('true');
    expect(text()).toContain('Browse catalogue to add products');
  });

  it('can be opened on a given type', async () => {
    await open('/enquiry?type=Custom');

    expect(field('type-Custom').getAttribute('aria-pressed')).toBe('true');
    expect(text()).toContain('What should be made or changed?');
  });

  it('shows what is wrong and sends nothing', async () => {
    await open();
    type('email', 'name@example');

    await click('submit');

    expect(text()).toContain('Enter your name.');
    expect(text()).toContain('Enter a valid email address.');
    expect(text()).toContain('Add at least one product from the catalogue.');
    expect(text()).toContain('Check the 3 highlighted fields, then submit again.');
    expect(field('name').getAttribute('aria-invalid')).toBe('true');
  });

  it('moves to the first field that needs attention', async () => {
    await open();
    document.body.appendChild(element());
    type('name', 'Asha');

    await click('submit');
    await new Promise(resolve => setTimeout(resolve, 50));

    expect(document.activeElement).toBe(field('email'));
    element().remove();
  });

  it('rejects a quantity below one', async () => {
    withBeaker();
    await open();
    fillContact();
    type('quantity-BK-250', '0');

    await click('submit');

    expect(text()).toContain('Enter a quantity of 1 or more.');
  });

  it('sends a product enquiry, shows the reference and empties the list', async () => {
    withBeaker();
    await open();
    expect(text()).toContain('Selected code · BK-250');
    fillContact();
    type('city', 'Madurai');
    type('quantity-BK-250', '12');
    type('notes-BK-250', 'Printed logo');
    type('message', 'Needed next month');

    await click('submit');
    const request = post();
    expect(request.request.body).toEqual({
      customerName: 'Asha',
      customerEmail: 'asha@example.com',
      city: 'Madurai',
      country: 'India',
      enquiryType: 'Products',
      message: 'Needed next month',
      productRequests: [
        { productName: 'Beaker', quantity: 12, productCode: 'BK-250', size: '250 ml', notes: 'Printed logo' },
      ],
      website: '',
    });
    expect(field<HTMLButtonElement>('submit').disabled).toBeTrue();
    expect(text()).toContain('Submitting your enquiry. Keep this page open.');

    request.flush({ id: '1', reference: 'ENQ-2026-0007' });
    await settle();

    expect(text()).toContain('Thank you — your enquiry is in review.');
    expect(text()).toContain('Reference ENQ-2026-0007');
    expect(text()).toContain('asha@example.com');
    expect(list.count()).toBe(0);
    // The submit button is gone, so focus moves to what replaced it.
    expect(document.activeElement?.textContent?.trim()).toBe('Thank you — your enquiry is in review.');
  });

  it('needs a message for a custom or general enquiry, sends no items and keeps the list', async () => {
    withBeaker();
    await open('/enquiry?type=General');
    fillContact();
    await click('submit');
    expect(text()).toContain('Tell us what you need.');

    type('message', 'Do you export?');
    await click('submit');
    const request = post();
    expect(request.request.body.productRequests).toEqual([]);
    request.flush({ id: '1', reference: 'ENQ-2026-0008' });
    await settle();

    expect(list.count()).toBe(1);
  });

  it('keeps every entry when sending fails, and can retry', async () => {
    withBeaker();
    await open();
    fillContact();
    await click('submit');
    post().flush('down', { status: 503, statusText: 'Unavailable' });
    await settle();

    expect(text()).toContain('We could not submit the enquiry. Your entries are preserved');
    expect(field('submit').textContent).toContain('Retry submission');
    expect(field('name').value).toBe('Asha');
    expect(list.count()).toBe(1);

    await click('submit');
    post().flush({ id: '1', reference: 'ENQ-2026-0009' });
    await settle();
  });

  it('explains when too many enquiries have been sent', async () => {
    await open('/enquiry?type=General');
    fillContact();
    type('message', 'Hello');
    await click('submit');
    post().flush('slow down', { status: 429, statusText: 'Too Many Requests' });
    await settle();

    expect(text()).toContain('Too many enquiries from this connection.');
  });

  it('gives a fresh form when the enquiry page is opened again after sending', async () => {
    await open('/enquiry?type=General');
    fillContact();
    type('message', 'Hello');
    await click('submit');
    post().flush({ id: '1', reference: 'ENQ-2026-0010' });
    await settle();

    await harness.navigateByUrl('/enquiry?type=Custom');
    await settle();

    expect(text()).toContain('Tell us what you need');
    expect(field('message').value).toBe('');
  });

  it('hides the trap field from people', async () => {
    await open();

    const trap = element().querySelector<HTMLInputElement>('input[name=website]')!;
    expect(trap.tabIndex).toBe(-1);
    expect(trap.closest('[aria-hidden=true]')).not.toBeNull();
  });
});
