import {
  AfterViewInit,
  Directive,
  ElementRef,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appScrollProgress]',
  standalone: true,
})
export class ScrollProgressDirective implements AfterViewInit, OnDestroy {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);

  private rafId: number | null = null;
  private scrollListener: (() => void) | null = null;
  private resizeListener: (() => void) | null = null;
  private motionQuery: MediaQueryList | null = null;
  private motionListener: ((event: MediaQueryListEvent) => void) | null = null;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const el = this.elementRef.nativeElement;
    el.style.setProperty('--sp', '0.5');

    if (typeof window.matchMedia === 'function') {
      this.motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (this.motionQuery.matches) {
        return;
      }

      this.motionListener = (event: MediaQueryListEvent) => {
        if (event.matches) {
          el.style.setProperty('--sp', '0.5');
          document.documentElement.style.setProperty('--page-sp', '0');
          this.cleanupListeners();
        }
      };
      this.motionQuery.addEventListener('change', this.motionListener);
    }

    const update = (): void => {
      this.rafId = null;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const totalTravel = vh + rect.height;
      const raw = totalTravel > 0 ? (vh - rect.top) / totalTravel : 0.5;
      const clamped = Math.max(0, Math.min(1, raw));
      el.style.setProperty('--sp', clamped.toFixed(4));

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const pageProgress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      document.documentElement.style.setProperty('--page-sp', pageProgress.toFixed(4));
    };

    const scheduleUpdate = (): void => {
      if (this.rafId === null) {
        this.rafId = window.requestAnimationFrame(update);
      }
    };

    this.scrollListener = scheduleUpdate;
    this.resizeListener = scheduleUpdate;

    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.scrollListener as () => void, { passive: true });
      window.addEventListener('resize', this.resizeListener as () => void, { passive: true });
      update();
    });
  }

  private cleanupListeners(): void {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.scrollListener) {
      window.removeEventListener('scroll', this.scrollListener);
      this.scrollListener = null;
    }
    if (this.resizeListener) {
      window.removeEventListener('resize', this.resizeListener);
      this.resizeListener = null;
    }
  }

  ngOnDestroy(): void {
    this.cleanupListeners();
    if (this.motionQuery && this.motionListener) {
      this.motionQuery.removeEventListener('change', this.motionListener);
      this.motionListener = null;
    }
  }
}
