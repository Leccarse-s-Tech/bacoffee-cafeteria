import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BUSINESS_INFO, FOOTER_LINKS } from '../../data/bacoffee.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  protected readonly business = BUSINESS_INFO;
  protected readonly navLinks = FOOTER_LINKS;
}
