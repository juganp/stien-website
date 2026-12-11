import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ViewportScroller } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { CataloguePreviewComponent } from './catalogue-preview.component';

describe('CataloguePreviewComponent', () => {
  let fixture: ComponentFixture<CataloguePreviewComponent>;
  let http: HttpTestingController;
  const element = () => fixture.nativeElement as HTMLElement;
  const request = () => http.expectOne(r => r.url.endsWith('/families'));
  const page = (items: object[]) => ({ items, totalCount: items.length, page: 1, pageSize: 4, totalPages: 1, capacities: [] });

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()] });
    fixture = TestBed.createComponent(CataloguePreviewComponent);
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  it('asks for four featured families and shows them', () => {
    const req = request();
    expect(req.request.params.get('featured')).toBe('true');
    expect(req.request.params.get('pageSize')).toBe('4');

    req.flush(page([{ id: 'f1', name: 'Beaker', sectionName: 'General', application: null, sizeCount: 3, imageUrl: null }]));
    fixture.detectChanges();

    expect(element().querySelector('a[href="/catalogue/f1"]')!.textContent).toContain('Beaker');
    expect(element().textContent).toContain('Image coming soon');
  });

  it('stays out of the page when there are no families', () => {
    request().flush(page([]));
    fixture.detectChanges();

    expect(element().textContent!.trim()).toBe('');
  });

  it('stays out of the page when the catalogue cannot be reached', () => {
    request().flush('down', { status: 503, statusText: 'Unavailable' });
    fixture.detectChanges();

    expect(element().textContent!.trim()).toBe('');
  });

  const arrive = async (url: string) => {
    const scroll = spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor');
    await TestBed.inject(Router).navigateByUrl(url);
    request().flush(page([]));
    fixture.detectChanges();
    await new Promise(resolve => setTimeout(resolve, 50));
    return scroll;
  };

  it('scrolls to the linked section again once its own height is final', async () => {
    expect(await arrive('/#about')).toHaveBeenCalledWith('about');
  });

  it('leaves the page where it is when no section was linked', async () => {
    expect(await arrive('/')).not.toHaveBeenCalled();
  });

  it('does not pull back a visitor who has already scrolled', async () => {
    window.dispatchEvent(new Event('wheel'));

    expect(await arrive('/#about')).not.toHaveBeenCalled();
  });
});
