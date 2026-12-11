import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CustomGlasswareComponent } from './custom-glassware.component';

describe('CustomGlasswareComponent', () => {
  let fixture: ComponentFixture<CustomGlasswareComponent>;
  const element = () => fixture.nativeElement as HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    fixture = TestBed.createComponent(CustomGlasswareComponent);
    fixture.detectChanges();
  });

  it('opens the enquiry with custom glassware preselected from both buttons', () => {
    const links = [...element().querySelectorAll<HTMLAnchorElement>('a.btn')];

    expect(links.map(a => a.textContent!.trim())).toEqual(['Submit a custom requirement', 'Submit a custom requirement']);
    expect(links.map(a => a.getAttribute('href'))).toEqual(['/enquiry?type=Custom', '/enquiry?type=Custom']);
  });

  it('shows the two jobs with described pictures', () => {
    const pictures = [...element().querySelectorAll('img')];

    expect(pictures.length).toBe(2);
    expect(pictures.every(img => img.alt.length > 0)).toBeTrue();
  });

  it('lists the six stages in order', () => {
    const stages = [...element().querySelectorAll('ol h3')].map(h => h.textContent!.trim());

    expect(stages).toEqual(['Share requirement', 'Feasibility review', 'Confirm specification', 'Quotation',
      'Fabrication', 'Inspection & dispatch']);
  });
});
