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

  it('has the approved sections and a way to get in touch', () => {
    const element = render();

    expect([...element.querySelectorAll('h2')].map(h => h.textContent!.trim())).toEqual([
      'Information you provide', 'How we use it', 'Sharing and access', 'Retention', 'Your choices and contact',
    ]);
    expect(element.querySelector('a[href="mailto:support@stienglassware.com"]')).not.toBeNull();
    expect(element.querySelector('a[href="/"]')!.textContent).toContain('Return to homepage');
  });

  it('never shows a draft banner', () => {
    expect(render().textContent).not.toContain('REVIEW REQUIRED BEFORE LAUNCH');
  });
});
