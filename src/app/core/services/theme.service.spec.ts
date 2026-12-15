import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  const create = () => {
    TestBed.resetTestingModule();
    return TestBed.inject(ThemeService);
  };
  const theme = () => document.documentElement.getAttribute('data-theme');

  beforeEach(() => localStorage.removeItem('stien-theme'));
  afterAll(() => localStorage.removeItem('stien-theme'));

  it('starts light when nothing is stored', () => {
    expect(create().isDark()).toBeFalse();
    expect(theme()).toBe('light');
  });

  it('starts dark when dark was chosen before', () => {
    localStorage.setItem('stien-theme', 'dark');

    expect(create().isDark()).toBeTrue();
    expect(theme()).toBe('dark');
  });

  it('remembers a manual choice', () => {
    create().toggle();

    expect(localStorage.getItem('stien-theme')).toBe('dark');
    expect(create().isDark()).toBeTrue();
  });
});
