import { Component, input, output } from '@angular/core';
import { CatalogSection } from '../../core/models/catalog.model';

export type FilterKind = 'section' | 'family' | 'capacity';
export type Selected = Record<FilterKind, string[]>;

/** The checkboxes: a section and family tree, and the capacities on offer. */
@Component({
  selector: 'app-filter-panel',
  standalone: true,
  template: `
    <div class="head">
      <h2>Filters</h2>
      <button type="button" (click)="cleared.emit()">Clear all</button>
    </div>

    @if (tree().length) {
      <fieldset>
        <legend>Category</legend>
        @for (section of tree(); track section.id) {
          <label>
            <input type="checkbox" [value]="section.id" [checked]="selected().section.includes(section.id)"
              (change)="toggled.emit({ kind: 'section', value: section.id })">
            {{ section.name }}
          </label>
          @for (family of section.families; track family.id) {
            <!-- A top-level category holding products is its own family; one box is enough. -->
            @if (family.id !== section.id) {
              <label class="child">
                <input type="checkbox" [value]="family.id" [checked]="selected().family.includes(family.id)"
                  (change)="toggled.emit({ kind: 'family', value: family.id })">
                {{ family.name }}
              </label>
            }
          }
        }
      </fieldset>
    }

    @if (capacities().length) {
      <fieldset>
        <legend>Capacity</legend>
        @for (capacity of capacities(); track capacity) {
          <label>
            <input type="checkbox" [value]="capacity" [checked]="selected().capacity.includes(capacity)"
              (change)="toggled.emit({ kind: 'capacity', value: capacity })">
            {{ capacity }}
          </label>
        }
      </fieldset>
    }
  `,
  styles: `
    :host { display: flex; flex-direction: column; gap: 16px; padding: 24px; border: 1px solid var(--border-soft); border-radius: 16px; background: var(--bg-surface); }
    .head { display: flex; align-items: center; justify-content: space-between; }
    h2 { font-size: 14px; line-height: 20px; }
    .head button { min-height: 32px; border: 0; background: none; color: var(--text-brand); font: 600 12px var(--font-display); cursor: pointer; }
    .head button:hover { text-decoration: underline; }
    fieldset { border: 0; }
    legend { color: var(--text-brand); font: 600 12px/16px var(--font-display); letter-spacing: 0.07em; text-transform: uppercase; }
    label { display: flex; align-items: center; gap: 12px; min-height: 44px; color: var(--text-secondary); font-size: 14px; cursor: pointer; }
    label.child { padding-left: 24px; }
    input { flex: none; width: 18px; height: 18px; accent-color: var(--action-primary); }
    label:has(:checked) { color: var(--text-primary); }
  `,
})
export class FilterPanelComponent {
  readonly tree = input.required<CatalogSection[]>();
  readonly capacities = input.required<string[]>();
  readonly selected = input.required<Selected>();
  readonly toggled = output<{ kind: FilterKind; value: string }>();
  readonly cleared = output<void>();
}
