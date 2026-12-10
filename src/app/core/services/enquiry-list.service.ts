import { Injectable, computed, signal } from '@angular/core';

export interface EnquiryItem {
  code: string;
  name: string;
  size: string;
  quantity: number;
  notes?: string;
}

const STORAGE_KEY = 'stien-enquiry-list';

/** The sizes a visitor has collected for one enquiry. Kept in the browser until sent. */
@Injectable({ providedIn: 'root' })
export class EnquiryListService {
  private readonly list = signal<EnquiryItem[]>(load());
  readonly items = this.list.asReadonly();
  readonly count = computed(() => this.list().length);

  add(item: Omit<EnquiryItem, 'quantity'>, quantity = 1): void {
    const amount = whole(quantity);
    this.change(items =>
      items.some(i => i.code === item.code)
        ? items.map(i => (i.code === item.code ? { ...i, quantity: i.quantity + amount } : i))
        : [...items, { ...item, quantity: amount }],
    );
  }

  setQuantity(code: string, quantity: number): void {
    this.change(items => items.map(i => (i.code === code ? { ...i, quantity: whole(quantity) } : i)));
  }

  setNotes(code: string, notes: string): void {
    this.change(items => items.map(i => (i.code === code ? { ...i, notes } : i)));
  }

  remove(code: string): void {
    this.change(items => items.filter(i => i.code !== code));
  }

  clear(): void {
    this.change(() => []);
  }

  private change(update: (items: EnquiryItem[]) => EnquiryItem[]): void {
    this.list.update(update);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.list()));
    } catch {
      // Storage can be blocked or full; the list then lasts for this visit only.
    }
  }
}

function whole(quantity: number): number {
  return Number.isFinite(quantity) ? Math.max(1, Math.floor(quantity)) : 1;
}

function load(): EnquiryItem[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(value) && value.every(isItem) ? value : [];
  } catch {
    return [];
  }
}

function isItem(value: unknown): value is EnquiryItem {
  const item = value as Partial<EnquiryItem> | null;
  return (
    typeof item?.code === 'string' &&
    typeof item.name === 'string' &&
    typeof item.size === 'string' &&
    typeof item.quantity === 'number' &&
    (item.notes === undefined || typeof item.notes === 'string')
  );
}
