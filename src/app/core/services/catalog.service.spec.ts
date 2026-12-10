import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { FamilyPage } from '../models/catalog.model';
import { CatalogService } from './catalog.service';

describe('CatalogService', () => {
  let service: CatalogService;
  let http: HttpTestingController;
  const api = `${environment.vilaiflowApiUrl}/api/public/catalog`;

  const page = (imageUrl: string | null): FamilyPage => ({
    items: [{ id: 'f1', name: 'Beaker', sectionName: 'General', application: null, sizeCount: 3, imageUrl }],
    totalCount: 1, page: 1, pageSize: 20, totalPages: 1, capacities: [],
  });

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(CatalogService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('sends only the filters that are set', () => {
    service.families({ search: ' beaker ', capacity: [], featured: true, pageSize: 4 }).subscribe();

    const request = http.expectOne(r => r.url === `${api}/families`);
    expect(request.request.params.keys().sort()).toEqual(['featured', 'pageSize', 'search']);
    expect(request.request.params.get('search')).toBe('beaker');
    request.flush(page(null));
  });

  it('repeats a parameter for every ticked value', () => {
    service.families({ familyId: ['a', 'b'], capacity: ['250 ml'] }).subscribe();

    const request = http.expectOne(r => r.url === `${api}/families`);
    expect(request.request.params.getAll('familyId')).toEqual(['a', 'b']);
    expect(request.request.params.getAll('capacity')).toEqual(['250 ml']);
    request.flush(page(null));
  });

  it('turns the API image path into an address on the API host', () => {
    const urls: (string | null)[] = [];
    service.families().subscribe(result => urls.push(result.items[0].imageUrl));
    http.expectOne(`${api}/families`).flush(page('/api/public/catalog/images/p1'));
    service.families().subscribe(result => urls.push(result.items[0].imageUrl));
    http.expectOne(`${api}/families`).flush(page(null));

    expect(urls).toEqual([`${environment.vilaiflowApiUrl}/api/public/catalog/images/p1`, null]);
  });

  it('does the same for every size of a family', () => {
    let url: string | null = '';
    service.family('f1').subscribe(family => (url = family.products[0].imageUrl));

    http.expectOne(`${api}/families/f1`).flush({
      id: 'f1', name: 'Beaker', description: null, section: { id: 's', name: 'General' }, application: null,
      products: [{ id: 'p1', code: 'BK', name: 'Beaker', brand: null,
        imageUrl: '/api/public/catalog/images/p1', specifications: [] }],
    });

    expect(url as string | null).toBe(`${environment.vilaiflowApiUrl}/api/public/catalog/images/p1`);
  });
});
