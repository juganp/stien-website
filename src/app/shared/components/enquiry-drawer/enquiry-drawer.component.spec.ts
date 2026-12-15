import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EnquiryListService } from '../../../core/services/enquiry-list.service';
import { EnquiryDrawerComponent } from './enquiry-drawer.component';

describe('EnquiryDrawerComponent', () => {
  let fixture: ComponentFixture<EnquiryDrawerComponent>;
  let list: EnquiryListService;

  const element = () => fixture.nativeElement as HTMLElement;
  const text = () => element().textContent!.replace(/\s+/g, ' ');
  const click = (label: string) => {
    element().querySelector<HTMLElement>(`[aria-label="${label}"]`)!.click();
    fixture.detectChanges();
  };

  beforeEach(() => {
    localStorage.removeItem('stien-enquiry-list');
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    list = TestBed.inject(EnquiryListService);
    list.add({ code: 'BK-250', name: 'Beaker', size: '250 ml' }, 2);
    fixture = TestBed.createComponent(EnquiryDrawerComponent);
    fixture.detectChanges();
  });

  it('shows each item with its code and size', () => {
    expect(text()).toContain('Beaker');
    expect(text()).toContain('BK-250 · 250 ml');
    expect(element().querySelector<HTMLInputElement>('input')!.value).toBe('2');
  });

  it('changes quantities with the stepper and by typing', () => {
    click('One more BK-250');
    expect(list.items()[0].quantity).toBe(3);
    click('One fewer BK-250');
    click('One fewer BK-250');
    click('One fewer BK-250');
    expect(list.items()[0].quantity).toBe(1);

    const input = element().querySelector('input')!;
    input.value = '40';
    input.dispatchEvent(new Event('change'));
    expect(list.items()[0].quantity).toBe(40);
  });

  it('removes an item and then says the list is empty', () => {
    click('Remove BK-250');

    expect(list.count()).toBe(0);
    expect(text()).toContain('Your list is empty');
    expect(element().querySelector('a[href="/catalogue"]')).not.toBeNull();
  });

  it('links on to the enquiry form', () => {
    expect(element().querySelector('a[href="/enquiry"]')!.textContent).toContain('Continue to enquiry');
  });
});
