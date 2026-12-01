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

interface TrackedNode {
  el: HTMLElement;
  currentSp: number;
  targetSp: number;
}

class SharedScrollTracker {
  private readonly nodes = new Set<TrackedNode>();
  private listening = false;
  private rafId: number | null = null;
  private currentPageSp = 0;
  private targetPageSp = 0;
  private motionQuery: MediaQueryList | null = null;
  private motionListener: ((event: MediaQueryListEvent) => void) | null = null;

  register(el: HTMLElement, ngZone: NgZone): TrackedNode | null {
    if (typeof window.matchMedia === 'function') {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (mq.matches) {
        return null;
      }
      if (!this.motionQuery) {
        this.motionQuery = mq;
        this.motionListener = (event: MediaQueryListEvent) => {
          if (event.matches) {
            this.resetAll();
          }
        };
        this.motionQuery.addEventListener('change', this.motionListener);
      }
    }

    const initialSp = this.computeElementSp(el);
    const node: TrackedNode = { el, currentSp: initialSp, targetSp: initialSp };
    el.style.setProperty('--sp', initialSp.toFixed(4));
    this.nodes.add(node);

    this.targetPageSp = this.computePageSp();
    this.currentPageSp = this.targetPageSp;
    document.documentElement.style.setProperty('--page-sp', this.currentPageSp.toFixed(4));

    if (!this.listening) {
      this.listening = true;
      ngZone.runOutsideAngular(() => {
        window.addEventListener('scroll', this.onScrollOrResize, { passive: true });
        window.addEventListener('resize', this.onScrollOrResize, { passive: true });
      });
    }

    return node;
  }

  unregister(node: TrackedNode | null): void {
    if (!node) {
      return;
    }
    this.nodes.delete(node);
    if (this.nodes.size === 0 && this.listening) {
      this.teardown();
    }
  }

  private readonly onScrollOrResize = (): void => {
    this.targetPageSp = this.computePageSp();
    for (const node of this.nodes) {
      node.targetSp = this.computeElementSp(node.el);
    }
    if (this.rafId === null) {
      this.rafId = window.requestAnimationFrame(this.tick);
    }
  };

  private readonly tick = (): void => {
    this.rafId = null;
    const lerp = 0.16;
    let active = false;

    const pageDiff = this.targetPageSp - this.currentPageSp;
    if (Math.abs(pageDiff) > 0.0005) {
      this.currentPageSp += pageDiff * lerp;
      active = true;
    } else {
      this.currentPageSp = this.targetPageSp;
    }
    document.documentElement.style.setProperty('--page-sp', this.currentPageSp.toFixed(4));

    for (const node of this.nodes) {
      const diff = node.targetSp - node.currentSp;
      if (Math.abs(diff) > 0.0005) {
        node.currentSp += diff * lerp;
        active = true;
      } else {
        node.currentSp = node.targetSp;
      }
      node.el.style.setProperty('--sp', node.currentSp.toFixed(4));
    }

    if (active) {
      this.rafId = window.requestAnimationFrame(this.tick);
    }
  };

  private computeElementSp(el: HTMLElement): number {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const totalTravel = vh + rect.height;
    const raw = totalTravel > 0 ? (vh - rect.top) / totalTravel : 0.5;
    return Math.max(0, Math.min(1, raw));
  }

  private computePageSp(): number {
    const vh = window.innerHeight || 1;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    return Math.max(0, Math.min(1, window.scrollY / maxScroll));
  }

  private resetAll(): void {
    document.documentElement.style.removeProperty('--page-sp');
    for (const node of this.nodes) {
      node.el.style.removeProperty('--sp');
    }
    this.teardown();
  }

  private teardown(): void {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.listening) {
      window.removeEventListener('scroll', this.onScrollOrResize);
      window.removeEventListener('resize', this.onScrollOrResize);
      this.listening = false;
    }
  }
}

const sharedTracker = new SharedScrollTracker();

@Directive({
  selector: '[appScrollProgress]',
  standalone: true,
})
export class ScrollProgressDirective implements AfterViewInit, OnDestroy {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);
  private node: TrackedNode | null = null;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.node = sharedTracker.register(this.elementRef.nativeElement, this.ngZone);
  }

  ngOnDestroy(): void {
    sharedTracker.unregister(this.node);
    this.node = null;
  }
}
