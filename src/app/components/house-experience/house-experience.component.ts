import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ScrollProgressDirective } from '../../directives/scroll-progress.directive';

@Component({
  selector: 'app-house-experience',
  standalone: true,
  imports: [ScrollProgressDirective],
  templateUrl: './house-experience.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HouseExperienceComponent {}
