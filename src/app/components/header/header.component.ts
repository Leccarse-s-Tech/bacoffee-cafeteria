import { ChangeDetectionStrategy, Component, HostListener, signal } from '@angular/core';
import { BUSINESS_INFO, NAV_LINKS } from '../../data/bacoffee.data';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  protected readonly business = BUSINESS_INFO;
  protected readonly navLinks = NAV_LINKS;
  protected readonly mobileMenuOpen = signal(false);

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.mobileMenuOpen()) {
      this.mobileMenuOpen.set(false);
    }
  }

  protected toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  protected closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
