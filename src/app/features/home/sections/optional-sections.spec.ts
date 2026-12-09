import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FaqComponent } from './faq.component';
import { PresenceComponent } from './presence.component';
import { StandardsComponent } from './standards.component';

describe('sections that wait for content', () => {
  const text = (fixture: ComponentFixture<unknown>) => (fixture.nativeElement as HTMLElement).textContent!.trim();

  it('shows no standards section until standards are supplied', () => {
    const fixture = TestBed.createComponent(StandardsComponent);
    fixture.detectChanges();
    expect(text(fixture)).toBe('');

    fixture.componentRef.setInput('standards', [{ name: 'Standard X', covers: 'Material', appliesTo: 'Beakers' }]);
    fixture.detectChanges();
    expect(text(fixture)).toContain('Standard X');
    expect(text(fixture)).toContain('not certified to these standards');
  });

  it('shows no FAQ section until answers are supplied', () => {
    const fixture = TestBed.createComponent(FaqComponent);
    fixture.detectChanges();
    expect(text(fixture)).toBe('');

    fixture.componentRef.setInput('questions', [{ question: 'Lead time?', answer: 'Two weeks.' }]);
    fixture.detectChanges();
    expect(text(fixture)).toContain('Lead time?');
  });
});

describe('PresenceComponent', () => {
  it('lets a narrow screen open and close the full organisation list', () => {
    const fixture = TestBed.createComponent(PresenceComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const toggle = () => element.querySelector<HTMLButtonElement>('button')!;
    expect(toggle().textContent).toContain('View all organisations (7)');
    expect(element.querySelector('.organisations')!.classList).not.toContain('all');

    toggle().click();
    fixture.detectChanges();

    expect(toggle().textContent).toContain('Show fewer');
    expect(element.querySelector('.organisations')!.classList).toContain('all');
  });
});
