import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { FamilyPage } from '../../../core/models/catalog.model';
import { SearchPanelComponent } from './search-panel.component';

describe('SearchPanelComponent', () => {
  let fixture: ComponentFixture<SearchPanelComponent>;
  let http: HttpTestingController;

  const results = (...names: string[]): FamilyPage => ({
    items: names.map((name, i) => ({ id: `f${i}`, name, sectionName: 'General', application: null,
      sizeCount: 3, imageUrl: null })),
    totalCount: names.length, page: 1, pageSize: 5, totalPages: 1, capacities: [],
  });

  const text = () => (fixture.nativeElement as HTMLElement).textContent ?? '';

  const type = (value: string) => {
    const input = (fixture.nativeElement as HTMLElement).querySelector('input')!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    tick(300);
    fixture.detectChanges();
  };

  const request = () => http.expectOne(r => r.url.endsWith('/families'));

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    fixture = TestBed.createComponent(SearchPanelComponent);
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  it('lists matching families with links', fakeAsync(() => {
    type('beak');
    expect(text()).toContain('Searching');

    request().flush(results('Beaker'));
    fixture.detectChanges();

    expect(text()).toContain('Beaker');
    expect((fixture.nativeElement as HTMLElement).querySelector('a[href="/catalogue/f0"]')).not.toBeNull();
  }));

  it('says when nothing matches', fakeAsync(() => {
    type('zzz');
    request().flush(results());
    fixture.detectChanges();

    expect(text()).toContain('No products match');
  }));

  it('says when search is unavailable, and recovers on the next try', fakeAsync(() => {
    type('beak');
    request().flush('down', { status: 503, statusText: 'Unavailable' });
    fixture.detectChanges();
    expect(text()).toContain('Search is unavailable');

    type('beaker');
    request().flush(results('Beaker'));
    fixture.detectChanges();
    expect(text()).toContain('Beaker');
  }));

  it('asks nothing for an empty term', fakeAsync(() => {
    type('  ');

    http.expectNone(r => r.url.endsWith('/families'));
  }));
});
