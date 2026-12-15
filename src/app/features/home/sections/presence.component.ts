import { Component, signal } from '@angular/core';
import { ORGANISATIONS, PRESENCE } from '../../../core/content/home';

@Component({
  selector: 'app-presence',
  standalone: true,
  templateUrl: './presence.component.html',
  styleUrl: './presence.component.scss',
})
export class PresenceComponent {
  readonly regions = PRESENCE;
  readonly organisations = ORGANISATIONS;
  /** Narrow screens show the first four until asked for the rest. */
  readonly showAll = signal(false);
}
