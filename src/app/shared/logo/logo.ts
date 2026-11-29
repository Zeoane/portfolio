import { Component, input } from '@angular/core';

/** Logo with code icon, name and role. */
@Component({
  selector: 'app-logo',
  templateUrl: './logo.html',
  styleUrl: './logo.scss',
  host: { '[class.dark]': "variant() === 'dark'", '[class.compact]': 'compact()' },
})
export class Logo {
  /** Color variant for dark or blue backgrounds. */
  readonly variant = input<'light' | 'dark'>('light');
  /** Smaller text, e.g. in the mobile header. */
  readonly compact = input(false);
}
