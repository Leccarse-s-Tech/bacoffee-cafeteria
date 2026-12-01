import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BUSINESS_INFO, GOOGLE_REVIEWS } from '../../data/bacoffee.data';
import { ScrollProgressDirective } from '../../directives/scroll-progress.directive';

@Component({
  selector: 'app-reviews-section',
  standalone: true,
  imports: [ScrollProgressDirective],
  templateUrl: './reviews-section.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReviewsSectionComponent {
  protected readonly business = BUSINESS_INFO;
  protected readonly col1Reviews = GOOGLE_REVIEWS.filter((review) => review.column === 1);
  protected readonly col2Reviews = GOOGLE_REVIEWS.filter((review) => review.column === 2);
  protected readonly col3Reviews = GOOGLE_REVIEWS.filter((review) => review.column === 3);
  protected readonly stars = [1, 2, 3, 4, 5] as const;
}
