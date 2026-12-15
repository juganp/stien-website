import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { CataloguePdfBannerComponent } from './catalogue-pdf-banner.component';

describe('CataloguePdfBannerComponent', () => {
  let fixture: ComponentFixture<CataloguePdfBannerComponent>;
  let http: HttpTestingController;
  const api = `${environment.vilaiflowApiUrl}/api/public/catalog/pdf`;
  const element = () => fixture.nativeElement as HTMLElement;
  const info = () => http.expectOne(`${api}/info`);

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CataloguePdfBannerComponent);
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  it('offers the download when a catalogue is published', () => {
    expect(element().textContent!.trim()).toBe('');

    info().flush({ editionText: '2026 Edition', publishedAt: '2026-12-10T06:00:00Z', sizeBytes: 10, fileName: 'x.pdf' });
    fixture.detectChanges();

    expect(element().querySelector('h2')!.textContent).toContain('Download the product catalogue');
    expect(element().textContent).toContain('without prices');
    const link = element().querySelector('a')!;
    expect(link.textContent!.trim()).toBe('Download PDF');
    expect(link.getAttribute('href')).toBe(api);
    expect(element().querySelector('img')!.getAttribute('alt')).toBe('');
  });

  it('shows nothing when no catalogue is published', () => {
    info().flush(null, { status: 204, statusText: 'No Content' });
    fixture.detectChanges();

    expect(element().textContent!.trim()).toBe('');
  });

  it('shows nothing when the service cannot answer', () => {
    info().flush('down', { status: 503, statusText: 'Unavailable' });
    fixture.detectChanges();

    expect(element().textContent!.trim()).toBe('');
  });
});
