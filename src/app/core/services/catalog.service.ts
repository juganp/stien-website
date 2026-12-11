import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CataloguePdf, CatalogSection, FamilyDetail, FamilyPage, FamilyQuery } from '../models/catalog.model';

/** Reads the public catalogue from VilaiFlow. */
@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly http = inject(HttpClient);
  private readonly host = environment.vilaiflowApiUrl;
  private readonly base = `${this.host}/api/public/catalog`;

  /** The file itself. A plain link: the service sends it as an attachment. */
  readonly pdfUrl = `${this.base}/pdf`;

  /** Null when no catalogue is published (the API answers 204). */
  pdf(): Observable<CataloguePdf | null> {
    return this.http.get<CataloguePdf | null>(`${this.pdfUrl}/info`);
  }

  tree(): Observable<CatalogSection[]> {
    return this.http.get<CatalogSection[]>(`${this.base}/tree`);
  }

  families(query: FamilyQuery = {}): Observable<FamilyPage> {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(query)) {
      for (const item of Array.isArray(value) ? value : [value]) {
        const text = typeof item === 'string' ? item.trim() : item;
        if (text !== undefined && text !== '' && text !== false) {
          params = params.append(key, String(text));
        }
      }
    }

    return this.http.get<FamilyPage>(`${this.base}/families`, { params }).pipe(
      map(page => ({ ...page, items: page.items.map(item => this.withHost(item)) })),
    );
  }

  family(id: string): Observable<FamilyDetail> {
    return this.http.get<FamilyDetail>(`${this.base}/families/${encodeURIComponent(id)}`).pipe(
      map(family => ({ ...family, products: family.products.map(product => this.withHost(product)) })),
    );
  }

  private withHost<T extends { imageUrl: string | null }>(item: T): T {
    return item.imageUrl ? { ...item, imageUrl: this.host + item.imageUrl } : item;
  }
}
