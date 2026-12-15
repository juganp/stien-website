import { AfterViewInit, Component, ElementRef, inject, output, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EnquiryListService } from '../../../core/services/enquiry-list.service';

/** The enquiry list: a panel at the side, or the whole screen on a phone. */
@Component({
  selector: 'app-enquiry-drawer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './enquiry-drawer.component.html',
  styleUrl: './enquiry-drawer.component.scss',
})
export class EnquiryDrawerComponent implements AfterViewInit {
  readonly list = inject(EnquiryListService);
  readonly closed = output<void>();
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  /** A modal dialog keeps keyboard focus inside the panel and closes on Escape. */
  ngAfterViewInit(): void {
    this.dialog().nativeElement.showModal();
  }

  /** A click on the dimmed page behind lands on the dialog element itself. */
  onClick(event: Event): void {
    if (event.target === this.dialog().nativeElement) this.closed.emit();
  }
}
