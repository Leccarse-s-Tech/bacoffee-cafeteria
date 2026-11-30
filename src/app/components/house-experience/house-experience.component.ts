import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HOUSE_HIGHLIGHTS } from '../../data/bacoffee.data';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-house-experience',
  standalone: true,
  imports: [RevealOnScrollDirective],
  templateUrl: './house-experience.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HouseExperienceComponent {
  protected readonly highlights = HOUSE_HIGHLIGHTS;
}
