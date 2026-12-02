import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BUSINESS_INFO, FOOD_CAROUSEL_ITEMS } from '../../data/bacoffee.data';
import { ScrollProgressDirective } from '../../directives/scroll-progress.directive';

@Component({
  selector: 'app-food-carousel',
  standalone: true,
  imports: [ScrollProgressDirective],
  templateUrl: './food-carousel.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FoodCarouselComponent implements AfterViewInit, OnDestroy {
  @ViewChild('track', { static: false }) trackRef?: ElementRef<HTMLDivElement>;

  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);

  protected readonly business = BUSINESS_INFO;
  protected readonly items = FOOD_CAROUSEL_ITEMS;
  protected readonly progress = signal(1 / FOOD_CAROUSEL_ITEMS.length);
  protected readonly canPrev = signal(false);
  protected readonly canNext = signal(true);
  protected readonly dragging = signal(false);

  private scrollListener: (() => void) | null = null;
  private resizeListener: (() => void) | null = null;
  private isPointerDown = false;
  private dragStartX = 0;
  private dragStartScrollLeft = 0;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const track = this.trackRef?.nativeElement;
    if (!track) {
      return;
    }

    this.ngZone.runOutsideAngular(() => {
      this.scrollListener = () => this.syncScrollState();
      this.resizeListener = () => this.syncScrollState();
      track.addEventListener('scroll', this.scrollListener, { passive: true });
      window.addEventListener('resize', this.resizeListener, { passive: true });
    });

    this.syncScrollState();
  }

  protected scrollByStep(direction: -1 | 1): void {
    const track = this.trackRef?.nativeElement;
    if (!track) {
      return;
    }

    const firstCard = track.firstElementChild as HTMLElement | null;
    const cardStep = firstCard ? firstCard.getBoundingClientRect().width + 20 : track.clientWidth * 0.78;
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    track.scrollBy({
      left: direction * cardStep,
      behavior: reduced ? 'auto' : 'smooth',
    });
  }

  protected onTrackKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.scrollByStep(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.scrollByStep(-1);
    }
  }

  protected onPointerDown(event: PointerEvent): void {
    if (event.pointerType !== 'mouse' || event.button !== 0) {
      return;
    }
    const track = this.trackRef?.nativeElement;
    if (!track) {
      return;
    }
    this.isPointerDown = true;
    this.dragging.set(true);
    this.dragStartX = event.clientX;
    this.dragStartScrollLeft = track.scrollLeft;
    track.setPointerCapture(event.pointerId);
  }

  protected onPointerMove(event: PointerEvent): void {
    if (!this.isPointerDown) {
      return;
    }
    const track = this.trackRef?.nativeElement;
    if (!track) {
      return;
    }
    const delta = event.clientX - this.dragStartX;
    track.scrollLeft = this.dragStartScrollLeft - delta;
  }

  protected onPointerUp(event: PointerEvent): void {
    if (!this.isPointerDown) {
      return;
    }
    this.isPointerDown = false;
    this.dragging.set(false);
    const track = this.trackRef?.nativeElement;
    if (track && track.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId);
    }
  }

  private syncScrollState(): void {
    const track = this.trackRef?.nativeElement;
    if (!track) {
      return;
    }

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, track.scrollLeft / maxScroll)) : 1;
    const minFraction = 1 / this.items.length;
    const nextProgress = minFraction + (1 - minFraction) * ratio;
    const nextPrev = track.scrollLeft > 8;
    const nextNext = track.scrollLeft < maxScroll - 8;

    if (
      Math.abs(nextProgress - this.progress()) > 0.005 ||
      nextPrev !== this.canPrev() ||
      nextNext !== this.canNext()
    ) {
      this.ngZone.run(() => {
        this.progress.set(nextProgress);
        this.canPrev.set(nextPrev);
        this.canNext.set(nextNext);
      });
    }
  }

  ngOnDestroy(): void {
    const track = this.trackRef?.nativeElement;
    if (track && this.scrollListener) {
      track.removeEventListener('scroll', this.scrollListener);
    }
    if (this.resizeListener) {
      window.removeEventListener('resize', this.resizeListener);
    }
  }
}
