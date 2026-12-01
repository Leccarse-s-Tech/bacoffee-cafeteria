import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HOUSE_TAGS } from '../../data/bacoffee.data';
import { ScrollProgressDirective } from '../../directives/scroll-progress.directive';

@Component({
  selector: 'app-house-experience',
  standalone: true,
  imports: [ScrollProgressDirective],
  templateUrl: './house-experience.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HouseExperienceComponent {
  protected readonly tags = HOUSE_TAGS;
}
