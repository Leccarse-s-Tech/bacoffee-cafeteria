import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { BUSINESS_INFO, MENU_CATEGORIES } from '../../data/bacoffee.data';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-menu-showcase',
  standalone: true,
  imports: [RevealOnScrollDirective],
  templateUrl: './menu-showcase.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuShowcaseComponent {
  protected readonly business = BUSINESS_INFO;
  protected readonly categories = MENU_CATEGORIES;
  protected readonly activeCategoryId = signal<string>(MENU_CATEGORIES[0].id);

  protected readonly activeCategory = computed(
    () => this.categories.find((category) => category.id === this.activeCategoryId()) ?? this.categories[0]
  );

  protected selectCategory(categoryId: string): void {
    this.activeCategoryId.set(categoryId);
  }

  protected onTabKeydown(event: KeyboardEvent, currentIndex: number): void {
    const total = this.categories.length;
    let nextIndex = -1;

    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % total;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + total) % total;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = total - 1;
    }

    if (nextIndex === -1) {
      return;
    }

    event.preventDefault();
    const nextCategory = this.categories[nextIndex];
    this.selectCategory(nextCategory.id);

    const nextButton = document.getElementById(`tab-${nextCategory.id}`);
    nextButton?.focus();
  }
}
