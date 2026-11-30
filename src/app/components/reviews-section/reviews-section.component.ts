import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BUSINESS_INFO, GOOGLE_REVIEWS } from '../../data/bacoffee.data';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-reviews-section',
  standalone: true,
  imports: [RevealOnScrollDirective],
  templateUrl: './reviews-section.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReviewsSectionComponent {
  protected readonly business = BUSINESS_INFO;
  protected readonly featuredReviews = GOOGLE_REVIEWS.filter((review) => review.featured);
  protected readonly regularReviews = GOOGLE_REVIEWS.filter((review) => !review.featured);
  protected readonly stars = [1, 2, 3, 4, 5] as const;
}
