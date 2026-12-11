import { Component, ElementRef, OnDestroy, afterNextRender, viewChild } from '@angular/core';

interface Point {
  x: number;
  y: number;
}

/** Fades the orb in at the start of a journey and out at the end. */
const FADE: Keyframe[] = [
  { opacity: 0 },
  { opacity: 0.85, offset: 0.18 },
  { opacity: 0.85, offset: 0.82 },
  { opacity: 0 },
];

/** Floating orb that appears, drifts across the page and vanishes again. */
@Component({
  selector: 'app-orb',
  templateUrl: './orb.html',
  styleUrl: './orb.scss',
})
export class Orb implements OnDestroy {
  private readonly orb = viewChild.required<ElementRef<HTMLElement>>('orb');
  private animations: Animation[] = [];
  private pauseTimer?: ReturnType<typeof setTimeout>;
  private stopped = false;

  constructor() {
    afterNextRender(() => {
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) this.travel();
    });
  }

  ngOnDestroy(): void {
    this.stopped = true;
    clearTimeout(this.pauseTimer);
    this.animations.forEach((animation) => animation.cancel());
  }

  /** Runs one journey from a random start to a random end, then pauses. */
  private travel(): void {
    if (this.stopped) return;
    const element = this.orb().nativeElement;
    const timing = { duration: this.between(24000, 34000), easing: 'ease-in-out' };
    const [start, middle, end] = [this.randomPoint(), this.randomPoint(), this.randomPoint()];
    this.animations = [element.animate(this.path(start, middle, end), timing)];
    element
      .querySelectorAll('.fade')
      .forEach((part) => this.animations.push(part.animate(FADE, timing)));
    this.animations[0].finished
      .then(() => (this.pauseTimer = setTimeout(() => this.travel(), this.between(3000, 7000))))
      .catch(() => {});
  }

  /** Curves through the middle point while slowly turning and growing. */
  private path(start: Point, middle: Point, end: Point): Keyframe[] {
    return [
      { transform: this.place(start, 0.6, 0) },
      { transform: this.place(start, 0.9, 30), offset: 0.18 },
      { transform: this.place(middle, 1, 90), offset: 0.5 },
      { transform: this.place(end, 0.9, 150), offset: 0.82 },
      { transform: this.place(end, 0.6, 180) },
    ];
  }

  /** Returns a transform that moves, scales and turns the orb. */
  private place(point: Point, scale: number, turn: number): string {
    return `translate(${point.x}px, ${point.y}px) scale(${scale}) rotate(${turn}deg)`;
  }

  /** Returns a random point inside the viewport, leaving room for the orb. */
  private randomPoint(): Point {
    const size = this.orb().nativeElement.offsetWidth;
    return {
      x: this.between(-size * 0.3, innerWidth - size * 0.7),
      y: this.between(-size * 0.3, innerHeight - size * 0.7),
    };
  }

  /** Returns a random number between min and max. */
  private between(min: number, max: number): number {
    return min + Math.random() * (max - min);
  }
}
