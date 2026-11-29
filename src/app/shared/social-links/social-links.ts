import { Component, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { LINKS } from '../../data/links';

/** Email, GitHub and LinkedIn icon links. */
@Component({
  selector: 'app-social-links',
  imports: [NgTemplateOutlet, TranslatePipe],
  templateUrl: './social-links.html',
  styleUrl: './social-links.scss',
  host: { '[class.vertical]': 'vertical()', '[class.dark]': "variant() === 'dark'" },
})
export class SocialLinks {
  readonly vertical = input(false);
  readonly variant = input<'light' | 'dark'>('light');
  /** Icon order for hero or footer. */
  readonly order = input<'hero' | 'footer'>('hero');
  protected readonly links = LINKS;

  /** Returns the icon path for the variant and hover state. */
  protected icon(name: string, hover = false): string {
    const dark = this.variant() === 'dark' ? '-dark' : '';
    return `icons/${name}${dark}${hover ? '-hover' : ''}.svg`;
  }

  /** Returns the link target for an icon. */
  protected href(name: string): string {
    if (name === 'email') return 'mailto:' + this.links.email;
    return name === 'github' ? this.links.github : this.links.linkedin;
  }
}
