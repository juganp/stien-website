import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  PRIVACY_EFFECTIVE_DATE,
  PRIVACY_INTRODUCTION,
  PRIVACY_SECTIONS,
  PRIVACY_VERSION,
  PrivacyBlock,
} from '../../core/content/privacy';

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="section">
      <div class="wrap">
        <header>
          <p class="eyebrow">Version {{ version }}, effective {{ effective }}</p>
          <h1>Privacy Notice</h1>
          @for (paragraph of introduction; track paragraph) {
            <p class="muted">{{ paragraph }}</p>
          }
        </header>

        @for (section of sections; track section.title) {
          <section class="notice">
            <h2>{{ section.title }}</h2>
            @for (block of section.blocks; track $index) {
              @if (text(block); as value) {
                <p class="muted">{{ value }}</p>
              } @else if (subheading(block); as value) {
                <h3>{{ value }}</h3>
              } @else if (list(block); as items) {
                <ul class="muted">
                  @for (item of items; track item) {
                    <li>{{ item }}</li>
                  }
                </ul>
              } @else if (lines(block); as address) {
                <p class="muted lines">
                  @if (title(block)) {
                    <strong>{{ title(block) }}</strong>
                  }
                  @for (line of address; track line) {
                    <span>{{ line }}</span>
                  }
                </p>
              } @else if (contact(block); as rows) {
                <p class="muted lines">
                  @if (title(block)) {
                    <strong>{{ title(block) }}</strong>
                  }
                  @for (row of rows; track row.text) {
                    <span>
                      @if (row.label) {
                        {{ row.label }}:
                      }
                      @if (row.href) {
                        <a [href]="row.href">{{ row.text }}</a>
                      } @else {
                        {{ row.text }}
                      }
                    </span>
                  }
                </p>
              }
            }
          </section>
        }

        <a class="btn btn--secondary" routerLink="/">Return to homepage</a>
      </div>
    </section>
  `,
  styles: `
    .wrap { display: flex; flex-direction: column; align-items: flex-start; gap: 32px; max-width: 1184px; }
    header { display: flex; flex-direction: column; gap: 16px; }
    .notice { display: flex; flex-direction: column; gap: 12px; }
    h1 { font-size: clamp(30px, 2vw + 14px, 40px); line-height: 1.2; }
    h2 { font-size: 28px; }
    h3 { font-size: 20px; margin-top: 8px; }
    p.muted, ul.muted { max-width: 72ch; }
    ul { margin: 0; padding-left: 24px; list-style: disc; display: flex; flex-direction: column; gap: 8px; }
    .lines { display: flex; flex-direction: column; }
    .lines strong { color: var(--text-primary); font-weight: 600; }
    a:not(.btn) { text-decoration: underline; text-underline-offset: 3px; }
  `,
})
export class PrivacyComponent {
  readonly version = PRIVACY_VERSION;
  readonly effective = PRIVACY_EFFECTIVE_DATE;
  readonly introduction = PRIVACY_INTRODUCTION;
  readonly sections = PRIVACY_SECTIONS;

  text = (block: PrivacyBlock) => ('text' in block ? block.text : null);
  subheading = (block: PrivacyBlock) => ('subheading' in block ? block.subheading : null);
  list = (block: PrivacyBlock) => ('list' in block ? block.list : null);
  lines = (block: PrivacyBlock) => ('lines' in block ? block.lines : null);
  contact = (block: PrivacyBlock) => ('contact' in block ? block.contact : null);
  title = (block: PrivacyBlock) => ('title' in block ? block.title : undefined);
}
