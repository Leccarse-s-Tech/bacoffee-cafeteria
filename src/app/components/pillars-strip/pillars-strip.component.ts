import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PILLARS } from '../../data/bacoffee.data';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-pillars-strip',
  standalone: true,
  imports: [RevealOnScrollDirective],
  templateUrl: './pillars-strip.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PillarsStripComponent {
  protected readonly pillars = PILLARS;
}
