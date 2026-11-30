import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BRUNCH_AND_EVENTS } from '../../data/bacoffee.data';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-brunch-events',
  standalone: true,
  imports: [RevealOnScrollDirective],
  templateUrl: './brunch-events.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrunchEventsComponent {
  protected readonly panels = BRUNCH_AND_EVENTS;
}
