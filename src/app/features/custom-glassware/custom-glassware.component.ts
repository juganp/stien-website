import { Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { COMPANY } from '../../core/content/company';
import { CUSTOM_JOBS, CUSTOM_STAGES } from '../../core/content/custom';

@Component({
  selector: 'app-custom-glassware',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './custom-glassware.component.html',
  styleUrl: './custom-glassware.component.scss',
})
export class CustomGlasswareComponent {
  readonly company = COMPANY;
  readonly jobs = CUSTOM_JOBS;
  readonly stages = CUSTOM_STAGES;

  constructor() {
    inject(Title).setTitle('Custom lab glassware | Stien Glassware and Equipments');
  }
}
