import { Component, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../language.service';
import { Logo } from '../logo/logo';

/** Menu bar with navigation and language switch. */
@Component({
  selector: 'app-header',
  imports: [NgTemplateOutlet, RouterLink, TranslatePipe, Logo],
  templateUrl: './header.html',
  host: { '(window:scroll)': 'updateActive()' },
  styleUrl: './header.scss',
})
export class Header {
  protected readonly language = inject(LanguageService);
  protected readonly menuOpen = signal(false);

  protected readonly navItems = [
    { fragment: 'why-me', label: 'nav.whyMe' },
    { fragment: 'skills', label: 'nav.skills' },
    { fragment: 'projects', label: 'nav.projects' },
    { fragment: 'contact', label: 'nav.contact' },
  ];

  /** Section currently in view. */
  protected readonly activeFragment = signal<string | null>(null);

  constructor() {
    inject(Router).events.subscribe((event) => {
      if (event instanceof NavigationEnd) setTimeout(() => this.updateActive());
    });
  }

  /** Highlights the nav item of the section in view. */
  protected updateActive(): void {
    const line = window.innerHeight * 0.4;
    let current: string | null = null;
    for (const item of this.navItems) {
      const section = document.getElementById(item.fragment);
      if (section && section.getBoundingClientRect().top <= line) current = item.fragment;
    }
    this.activeFragment.set(current);
  }

  /** Opens or closes the mobile menu. */
  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  /** Closes the mobile menu. */
  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
