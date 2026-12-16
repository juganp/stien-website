import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { EnquiryListService } from '../../../core/services/enquiry-list.service';
import { HeaderComponent } from './header.component';

@Component({ standalone: true, template: '' })
class BlankComponent {}

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;
  let element: HTMLElement;

  const menu = () => element.querySelector('#site-menu');
  const list = () => TestBed.inject(EnquiryListService);
  const addBeaker = () => {
    list().add({ code: 'BK', name: 'Beaker', size: '250 ml' });
    fixture.detectChanges();
  };
  const listButton = () => element.querySelector('[data-test="enquiry-list"]');
  const click = (selector: string) => {
    element.querySelector<HTMLElement>(selector)!.click();
    fixture.detectChanges();
  };

  beforeEach(() => {
    localStorage.removeItem('stien-enquiry-list');
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: '**', component: BlankComponent }]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    fixture = TestBed.createComponent(HeaderComponent);
    element = fixture.nativeElement;
    document.body.appendChild(element);
    fixture.detectChanges();
  });

  afterEach(() => element.remove());

  it('opens the menu and closes it with Close', () => {
    expect(menu()).toBeNull();
    click('[data-test="menu-open"]');
    expect(menu()).not.toBeNull();
    click('[data-test="menu-close"]');
    expect(menu()).toBeNull();
  });

  it('closes the menu on Escape', () => {
    click('[data-test="menu-open"]');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(menu()).toBeNull();
  });

  it('closes the menu on a click outside the header', () => {
    click('[data-test="menu-open"]');
    document.body.click();
    fixture.detectChanges();

    expect(menu()).toBeNull();
  });

  it('closes the menu when the page changes', async () => {
    click('[data-test="menu-open"]');
    await TestBed.inject(Router).navigateByUrl('/catalogue');
    fixture.detectChanges();

    expect(menu()).toBeNull();
  });

  it('has no enquiry list button until something is added', () => {
    expect(listButton()).toBeNull();

    addBeaker();

    expect(listButton()!.textContent).toContain('· 1');
  });

  it('takes the button away again when the list is emptied', () => {
    addBeaker();
    expect(listButton()).not.toBeNull();

    list().remove('BK');
    fixture.detectChanges();

    expect(listButton()).toBeNull();
  });

  it('opens the enquiry list panel from the header button and closes it with Close', () => {
    addBeaker();
    click('[data-test="enquiry-list"]');
    expect(element.querySelector('app-enquiry-drawer dialog')!.textContent).toContain('Beaker');

    click('[data-test="drawer-close"]');
    expect(element.querySelector('app-enquiry-drawer')).toBeNull();
  });

  it('keeps the panel working if the list is emptied while it is open', () => {
    addBeaker();
    click('[data-test="enquiry-list"]');

    list().remove('BK');
    fixture.detectChanges();

    expect(listButton()).toBeNull();
    expect(element.querySelector('app-enquiry-drawer dialog')!.textContent).toContain('Your list is empty');
    click('[data-test="drawer-close"]');
    expect(element.querySelector('app-enquiry-drawer')).toBeNull();
  });

  const settle = async () => {
    await fixture.whenStable();
    fixture.detectChanges();
  };
  const escape = () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  const focused = () => document.activeElement?.getAttribute('data-test') ?? document.activeElement?.getAttribute('aria-label');

  it('moves focus into the menu, and back to its button on Escape', async () => {
    click('[data-test="menu-open"]');
    await settle();
    expect(focused()).toBe('menu-close');

    escape();
    await settle();
    expect(focused()).toBe('menu-open');
  });

  it('returns focus to the search button when search closes', async () => {
    click('[aria-label="Search products"]');
    await settle();
    escape();
    await settle();

    expect(focused()).toBe('Search products');
  });

  it('returns focus to the enquiry list button when the panel closes', async () => {
    addBeaker();
    click('[data-test="enquiry-list"]');
    await settle();
    click('[data-test="drawer-close"]');
    await settle();

    expect(focused()).toBe('enquiry-list');
  });

  it('returns focus to the logo when the button has gone because the list was emptied', async () => {
    addBeaker();
    click('[data-test="enquiry-list"]');
    await settle();
    list().remove('BK');
    fixture.detectChanges();
    click('[data-test="drawer-close"]');
    await settle();

    expect(focused()).toBe('Stien Glassware and Equipments, home');
  });
});
