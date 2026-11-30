import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { BUSINESS_INFO, OPENING_HOURS } from '../../data/bacoffee.data';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-visit-section',
  standalone: true,
  imports: [RevealOnScrollDirective],
  templateUrl: './visit-section.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VisitSectionComponent {
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly business = BUSINESS_INFO;
  protected readonly openingHours = OPENING_HOURS;
  protected readonly safeMapUrl: SafeResourceUrl =
    this.sanitizer.bypassSecurityTrustResourceUrl(BUSINESS_INFO.googleMapsEmbedUrl);
}
