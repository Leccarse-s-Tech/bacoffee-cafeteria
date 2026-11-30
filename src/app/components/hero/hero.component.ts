import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BUSINESS_INFO, HERO_METADATA } from '../../data/bacoffee.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  protected readonly business = BUSINESS_INFO;
  protected readonly metadata = HERO_METADATA;
}
