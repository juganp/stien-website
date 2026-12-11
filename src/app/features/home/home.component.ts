import { Component } from '@angular/core';
import { EnquiryCtaComponent } from '../../shared/components/enquiry-cta/enquiry-cta.component';
import { CataloguePreviewComponent } from './sections/catalogue-preview.component';
import { ContactBlockComponent } from './sections/contact-block.component';
import { ContextStripComponent } from './sections/context-strip.component';
import { FabricationProcessComponent } from './sections/fabrication-process.component';
import { FaqComponent } from './sections/faq.component';
import { HeritageComponent } from './sections/heritage.component';
import { HeroComponent } from './sections/hero.component';
import { IndustriesComponent } from './sections/industries.component';
import { OfferingComponent } from './sections/offering.component';
import { PresenceComponent } from './sections/presence.component';
import { QualityComponent } from './sections/quality.component';
import { StandardsComponent } from './sections/standards.component';
import { WhyStienComponent } from './sections/why-stien.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    ContextStripComponent,
    FabricationProcessComponent,
    CataloguePreviewComponent,
    OfferingComponent,
    IndustriesComponent,
    QualityComponent,
    StandardsComponent,
    WhyStienComponent,
    HeritageComponent,
    PresenceComponent,
    FaqComponent,
    ContactBlockComponent,
    EnquiryCtaComponent,
  ],
  // The order of the approved Figma homepage.
  template: `
    <app-hero />
    <app-context-strip />
    <app-fabrication-process />
    <app-catalogue-preview />
    <app-offering />
    <app-industries />
    <app-quality />
    <app-standards />
    <app-why-stien />
    <app-heritage />
    <app-presence />
    <app-faq />
    <app-contact-block />
    <app-enquiry-cta />
  `,
})
export class HomeComponent {}
