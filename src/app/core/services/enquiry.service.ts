import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export type EnquiryType = 'Products' | 'Custom' | 'General';

export interface EnquiryRequest {
  customerName: string;
  customerEmail: string;
  companyName?: string;
  phone?: string;
  city?: string;
  country?: string;
  enquiryType: EnquiryType;
  message?: string;
  productRequests: { productName: string; quantity: number; productCode: string; size: string; notes?: string }[];
  /** Hidden from people. VilaiFlow ignores a submission that fills it. */
  website: string;
}

export interface EnquiryResponse {
  id: string;
  reference: string;
}

@Injectable({ providedIn: 'root' })
export class EnquiryService {
  private readonly http = inject(HttpClient);

  submit(request: EnquiryRequest): Observable<EnquiryResponse> {
    return this.http.post<EnquiryResponse>(`${environment.vilaiflowApiUrl}/api/public/enquiries`, request);
  }
}
