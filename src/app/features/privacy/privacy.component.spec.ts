import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PrivacyComponent } from './privacy.component';

describe('PrivacyComponent', () => {
  const render = () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(PrivacyComponent);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };
  const texts = (element: HTMLElement, selector: string) =>
    [...element.querySelectorAll(selector)].map(e => e.textContent!.trim());

  it('is the version 1.0 notice, with its fifteen sections', () => {
    const element = render();

    expect(texts(element, 'h1')).toEqual(['Privacy Notice']);
    expect(texts(element, 'h2')).toEqual([
      '1. About us',
      '2. Scope of this notice',
      '3. Information we collect',
      '4. How we use your information',
      '5. Website storage and analytics',
      '6. Marketing communications',
      '7. Sharing personal information',
      '8. International data processing',
      '9. Data retention',
      '10. Information security',
      '11. Your privacy rights',
      '12. Exercising your rights and raising grievances',
      '13. Third-party websites',
      '14. Changes to this notice',
      '15. Contact us',
    ]);
    expect(texts(element, 'h3')).toEqual([
      'Contact and identification information',
      'Enquiry and transaction information',
      'Website and technical information',
      'Browser storage',
      'Website analytics',
    ]);
  });

  it('states its version and a real effective date', () => {
    const text = render().textContent!;

    expect(text).toContain('Version 1.0');
    expect(text).toContain('15 December 2026');
    expect(text).not.toMatch(/\[|\]/);
  });

  it('describes what the website does today', () => {
    const text = render().textContent!;

    expect(text).toContain('We use Cloudflare Web Analytics');
    expect(text).toContain('theme and products added to your enquiry list');
    expect(text).toContain('We do not sell personal information.');
    expect(text).toContain('Data Protection Board of India');
    expect(text).toContain('We respond to privacy requests and grievances within 30 calendar days');
  });

  it('lists the lists as lists', () => {
    const element = render();

    expect(element.querySelectorAll('ul').length).toBe(7);
    expect(texts(element, 'li')).toContain('Name.');
    expect(texts(element, 'li')).toContain('Government authorities and regulatory bodies where legally required.');
  });

  it('gives ways to get in touch', () => {
    const element = render();
    const href = (value: string) => element.querySelector(`a[href="${value}"]`);

    expect(href('mailto:privacy@stienglassware.com')).not.toBeNull();
    expect(href('mailto:support@stienglassware.com')).not.toBeNull();
    expect(href('tel:+919894829932')).not.toBeNull();
    expect(element.querySelector('a[href="/"]')!.textContent).toContain('Return to homepage');
  });

  it('uses the business name as registered', () => {
    const text = render().textContent!;

    expect(text).toContain('Stien Glassware and Equipments');
    expect(text).not.toContain('&');
  });

  it('never reads as a draft', () => {
    const text = render().textContent!;

    expect(text).not.toMatch(/draft/i);
    expect(text).not.toMatch(/legal review|company\/legal|REVIEW REQUIRED|reviewer/i);
  });
});
