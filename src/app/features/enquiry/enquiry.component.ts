import { HttpErrorResponse } from '@angular/common/http';
import { Component, ElementRef, Injector, afterNextRender, inject, input, linkedSignal, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { COMPANY } from '../../core/content/company';
import { COUNTRIES } from '../../core/content/countries';
import { EnquiryItem, EnquiryListService } from '../../core/services/enquiry-list.service';
import { EnquiryRequest, EnquiryService, EnquiryType } from '../../core/services/enquiry.service';

type State =
  | { status: 'editing' | 'sending' }
  | { status: 'failed'; message: string }
  | { status: 'sent'; reference: string; email: string };

const TYPES: { value: EnquiryType; label: string; messageLabel: string }[] = [
  { value: 'Products', label: 'Products', messageLabel: 'Project details (optional)' },
  { value: 'Custom', label: 'Custom glassware', messageLabel: 'What should be made or changed? *' },
  { value: 'General', label: 'General', messageLabel: 'Your message *' },
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

@Component({
  selector: 'app-enquiry',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './enquiry.component.html',
  styleUrls: ['./enquiry.component.scss', './enquiry-form.component.scss'],
})
export class EnquiryComponent {
  private readonly enquiries = inject(EnquiryService);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly injector = inject(Injector);
  readonly list = inject(EnquiryListService);
  readonly company = COMPANY;
  readonly countries = COUNTRIES;
  readonly types = TYPES;

  /** `?type=Custom` from the custom glassware page, for instance. */
  readonly type = input<string>();
  readonly selected = linkedSignal(() => TYPES.find(t => t.value === this.type()) ?? TYPES[0]);

  readonly form = inject(FormBuilder).nonNullable.group({
    name: '',
    email: '',
    organisation: '',
    phone: '',
    city: '',
    country: 'India',
    message: '',
    website: '',
  });

  readonly state = signal<State>({ status: 'editing' });
  /** Errors are shown only once the visitor has tried to submit, then follow their typing. */
  readonly attempted = signal(false);
  /** What is typed in each quantity box, which may not yet be a usable number. */
  private readonly typedQuantities = signal<Record<string, string>>({});

  constructor() {
    // The page is reused when it is opened again, so a sent enquiry must make way for a new one.
    inject(Router)
      .events.pipe(filter(e => e instanceof NavigationEnd), takeUntilDestroyed())
      .subscribe(() => {
        if (this.state().status === 'sent') this.startAgain();
      });
  }

  quantity(item: EnquiryItem): string {
    return this.typedQuantities()[item.code] ?? String(item.quantity);
  }

  enterQuantity(code: string, value: string): void {
    this.typedQuantities.update(all => ({ ...all, [code]: value }));
    if (usable(value)) this.list.setQuantity(code, Number(value));
  }

  badQuantity(item: EnquiryItem): boolean {
    return this.attempted() && !usable(this.quantity(item));
  }

  errors(): { name?: string; email?: string; message?: string; products?: string; count: number } {
    if (!this.attempted()) return { count: 0 };

    const { name, email, message } = this.form.getRawValue();
    const products = this.selected().value === 'Products';
    const errors = {
      name: name.trim() ? undefined : 'Enter your name.',
      email: EMAIL.test(email.trim()) ? undefined : 'Enter a valid email address.',
      message: products || message.trim() ? undefined : 'Tell us what you need.',
      products: !products || this.list.count() ? undefined : 'Add at least one product from the catalogue.',
    };
    const quantities = products ? this.list.items().filter(item => !usable(this.quantity(item))).length : 0;

    return { ...errors, count: Object.values(errors).filter(Boolean).length + quantities };
  }

  submit(): void {
    if (this.state().status === 'sending') return;

    this.attempted.set(true);
    if (this.errors().count) {
      this.state.set({ status: 'editing' });
      this.showFirstError();
      return;
    }

    const request = this.request();
    this.state.set({ status: 'sending' });
    this.enquiries.submit(request).subscribe({
      next: ({ reference }) => {
        this.state.set({ status: 'sent', reference, email: request.customerEmail });
        if (request.enquiryType === 'Products') this.list.clear();
        window.scrollTo({ top: 0 });
        this.showConfirmation();
      },
      error: (error: HttpErrorResponse) =>
        this.state.set({
          status: 'failed',
          message:
            error.status === 429
              ? `Too many enquiries from this connection. Try again later, or email ${COMPANY.supportEmail}.`
              : 'We could not submit the enquiry. Your entries are preserved; check the highlighted field or your connection and retry.',
        }),
    });
  }

  /** The submit button is gone with the form, so keyboard and screen reader users need a new place. */
  private showConfirmation(): void {
    afterNextRender(
      () => this.host.nativeElement.querySelector<HTMLElement>('.sent h1')?.focus({ preventScroll: true }),
      { injector: this.injector },
    );
  }

  /** The submit button is far below the fields; take the visitor to the first one at fault. */
  private showFirstError(): void {
    afterNextRender(
      () => this.host.nativeElement.querySelector<HTMLElement>('[aria-invalid=true], [data-test=browse]')?.focus(),
      { injector: this.injector },
    );
  }

  private request(): EnquiryRequest {
    const value = this.form.getRawValue();
    const type = this.selected().value;
    const optional = (key: 'organisation' | 'phone' | 'city' | 'country' | 'message') => value[key].trim() || undefined;

    return dropUndefined({
      customerName: value.name.trim(),
      customerEmail: value.email.trim(),
      companyName: optional('organisation'),
      phone: optional('phone'),
      city: optional('city'),
      country: optional('country'),
      enquiryType: type,
      message: optional('message'),
      productRequests:
        type !== 'Products'
          ? []
          : this.list.items().map(item =>
              dropUndefined({
                productName: item.name,
                quantity: item.quantity,
                productCode: item.code,
                size: item.size,
                notes: item.notes?.trim() || undefined,
              }),
            ),
      website: value.website,
    });
  }

  private startAgain(): void {
    this.form.reset();
    this.typedQuantities.set({});
    this.attempted.set(false);
    this.state.set({ status: 'editing' });
  }
}

function usable(quantity: string): boolean {
  return /^\d+$/.test(quantity.trim()) && Number(quantity) >= 1;
}

function dropUndefined<T extends object>(value: T): T {
  return Object.fromEntries(Object.entries(value).filter(([, v]) => v !== undefined)) as T;
}
