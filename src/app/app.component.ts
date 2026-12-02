import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BrunchEventsComponent } from './components/brunch-events/brunch-events.component';
import { FoodCarouselComponent } from './components/food-carousel/food-carousel.component';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { HouseExperienceComponent } from './components/house-experience/house-experience.component';
import { ReviewsSectionComponent } from './components/reviews-section/reviews-section.component';
import { VisitSectionComponent } from './components/visit-section/visit-section.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    FoodCarouselComponent,
    HouseExperienceComponent,
    BrunchEventsComponent,
    ReviewsSectionComponent,
    VisitSectionComponent,
    FooterComponent,
  ],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {}
