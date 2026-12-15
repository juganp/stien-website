import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section>
      <img class="photo" src="assets/images/hero-laboratory.webp" alt="" width="1586" height="992" fetchpriority="high">
      <div class="scrim"></div>
      <div class="wrap">
        <div class="content">
          <p class="eyebrow">Everyday labware. Specialist capability.</p>
          <h1>Local craft,<br><span>global standard.</span></h1>
          <p class="lead">Stien Glassware and Equipments supports teaching laboratories, research teams and industrial
            facilities with catalogue products and custom laboratory glassware.</p>
          <div class="button-row">
            <a class="btn btn--primary" routerLink="/catalogue">View catalogue</a>
            <a class="btn btn--secondary" routerLink="/enquiry">Discuss a requirement</a>
          </div>
          <p class="eyebrow">Education · R&amp;D · Industrial laboratories</p>
        </div>
      </div>
    </section>
  `,
  styleUrl: './hero.component.scss',
})
export class HeroComponent {}
