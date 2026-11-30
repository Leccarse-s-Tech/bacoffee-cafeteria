import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BUSINESS_INFO, NAV_LINKS } from '../../data/bacoffee.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  protected readonly business = BUSINESS_INFO;
  protected readonly navLinks = NAV_LINKS;
}
