import { Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { COMPANY } from '../../core/content/company';
import { PRIVACY_INTRODUCTION, PRIVACY_SECTIONS } from '../../core/content/privacy';

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="section">
      <div class="wrap">
        <p class="eyebrow">Privacy notice</p>
        <h1>How we handle enquiry information</h1>
        <p class="muted">{{ introduction }}</p>
        @for (section of sections; track section.title; let last = $last) {
          <div>
            <h2>{{ section.title }}</h2>
            <p class="muted">
              {{ section.text }}
              @if (last) {
                <a [href]="'mailto:' + company.supportEmail">{{ company.supportEmail }}</a>.
              }
            </p>
          </div>
        }
        <a class="btn btn--secondary" routerLink="/">Return to homepage</a>
      </div>
    </section>
  `,
  styles: `
    .wrap { display: flex; flex-direction: column; align-items: flex-start; gap: 32px; max-width: 1184px; }
    h1 { font-size: clamp(30px, 2vw + 14px, 40px); line-height: 1.2; }
    h2 { margin-bottom: 8px; font-size: 28px; }
    p.muted { max-width: 100ch; }
    .eyebrow, h1 { margin-bottom: -16px; }
  `,
})
export class PrivacyComponent {
  readonly company = COMPANY;
  readonly introduction = PRIVACY_INTRODUCTION;
  readonly sections = PRIVACY_SECTIONS;

  constructor() {
    inject(Title).setTitle('Privacy notice | Stien Glassware and Equipments');
  }
}
