import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PILLARS } from '../../data/bacoffee.data';

@Component({
  selector: 'app-pillars-strip',
  standalone: true,
  templateUrl: './pillars-strip.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PillarsStripComponent {
  protected readonly pillars = PILLARS;
}
