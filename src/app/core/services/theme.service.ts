import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'stien-theme';

/** Light unless the visitor has chosen dark. The choice is remembered. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly dark = signal(read() === 'dark');
  readonly isDark = this.dark.asReadonly();

  constructor() {
    this.apply();
  }

  toggle(): void {
    this.dark.update(value => !value);
    this.apply();
    try {
      localStorage.setItem(STORAGE_KEY, this.dark() ? 'dark' : 'light');
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
  }

  private apply(): void {
    document.documentElement.setAttribute('data-theme', this.dark() ? 'dark' : 'light');
  }
}

function read(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}
