import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  OnDestroy,
  PLATFORM_ID,
  Renderer2,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appRevealOnScroll]',
  standalone: true,
})
export class RevealOnScrollDirective implements AfterViewInit, OnDestroy {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);
  private readonly platformId = inject(PLATFORM_ID);

  @Input() revealDelay = 0;

  private observer: IntersectionObserver | null = null;
  private fallbackTimer: ReturnType<typeof setTimeout> | null = null;
  private motionQuery: MediaQueryList | null = null;
  private motionListener: ((event: MediaQueryListEvent) => void) | null = null;
  private scrollListener: (() => void) | null = null;
  private revealed = false;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (
      typeof window.matchMedia !== 'function' ||
      !('IntersectionObserver' in window)
    ) {
      this.revealNow(false);
      return;
    }

    const el = this.elementRef.nativeElement;
    this.motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (this.motionQuery.matches) {
      this.revealNow(false);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      this.revealNow(false);
      return;
    }

    const clampedDelay = Math.max(0, Math.min(this.revealDelay, 180));
    if (clampedDelay > 0) {
      this.renderer.setStyle(el, 'transition-delay', `${clampedDelay}ms`);
    }
    this.renderer.addClass(el, 'reveal-pending');

    this.motionListener = (event: MediaQueryListEvent) => {
      if (event.matches) {
        this.revealNow(false);
      }
    };
    this.motionQuery.addEventListener('change', this.motionListener);

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            this.revealNow(true);
            break;
          }
        }
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -24px 0px',
      }
    );
    this.observer.observe(el);

    this.scrollListener = () => {
      const currentRect = el.getBoundingClientRect();
      if (currentRect.top < window.innerHeight * 1.05) {
        this.revealNow(true);
      }
    };
    window.addEventListener('scroll', this.scrollListener, { passive: true });

    this.fallbackTimer = setTimeout(() => {
      this.revealNow(true);
    }, 3200);
  }

  private revealNow(withTransition: boolean): void {
    if (this.revealed) {
      return;
    }
    this.revealed = true;

    const el = this.elementRef.nativeElement;
    this.renderer.removeClass(el, 'reveal-pending');
    if (withTransition) {
      this.renderer.addClass(el, 'reveal-visible');
    } else {
      this.renderer.removeStyle(el, 'transition-delay');
    }
    this.cleanup();
  }

  private cleanup(): void {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    if (this.fallbackTimer !== null) {
      clearTimeout(this.fallbackTimer);
      this.fallbackTimer = null;
    }
    if (this.scrollListener) {
      window.removeEventListener('scroll', this.scrollListener);
      this.scrollListener = null;
    }
    if (this.motionQuery && this.motionListener) {
      this.motionQuery.removeEventListener('change', this.motionListener);
      this.motionListener = null;
    }
  }

  ngOnDestroy(): void {
    this.cleanup();
  }
}
