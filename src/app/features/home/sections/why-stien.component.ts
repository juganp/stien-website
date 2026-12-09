import { Component } from '@angular/core';

@Component({
  selector: 'app-why-stien',
  standalone: true,
  template: `
    <section class="section" id="about">
      <div class="wrap">
        <div class="story">
          <p class="eyebrow">Why Stien</p>
          <h2>A name shaped by science, permanence and the vessel.</h2>
          <p class="lead">Stien is a compact brand reference to scientific rigour and the craft of making glassware. Its
            sound and form recall Einstein as a symbol of disciplined inquiry.</p>
          <p class="lead">The associated idea of stone represents permanence and foundation, while the open curve in the
            registered mark is drawn from the rounded base of a flask. These are the meanings the brand carries—not a
            claim that “Stien” literally translates to stone.</p>
        </div>
        <aside>
          <p class="tagline">Local craft,<br>global standard.</p>
          <p class="say">Stien · pronounced “Steen”</p>
          <p class="lead">Founded in 2000<br>Tirunelveli, Tamil Nadu</p>
        </aside>
      </div>
    </section>
  `,
  styles: `
    .wrap { display: grid; gap: 40px; }
    .story { display: flex; flex-direction: column; gap: 18px; }
    aside { display: flex; flex-direction: column; gap: 24px; align-self: start; padding: 40px; border: 1px solid var(--border-default); border-radius: 24px; background: var(--bg-subtle); }
    .tagline { font: 600 clamp(32px, 3vw + 12px, 48px)/1.17 var(--font-display); }
    .say { color: var(--text-brand); font-weight: 600; }
    @media (min-width: 1100px) { .wrap { grid-template-columns: minmax(0, 720px) 1fr; } }
  `,
})
export class WhyStienComponent {}
