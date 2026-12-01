import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BRUNCH_AND_EVENTS } from '../../data/bacoffee.data';

@Component({
  selector: 'app-brunch-events',
  standalone: true,
  templateUrl: './brunch-events.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrunchEventsComponent {
  protected readonly panels = BRUNCH_AND_EVENTS;
}
