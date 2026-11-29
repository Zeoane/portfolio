import { Injectable, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export type Lang = 'de' | 'en';
const STORAGE_KEY = 'portfolio-lang';

/** Stores and switches the UI language. */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private translate = inject(TranslateService);
  readonly current = signal<Lang>(this.initialLang());

  constructor() {
    this.apply(this.current());
  }

  /** Switches and saves the language. */
  set(lang: Lang): void {
    this.current.set(lang);
    this.apply(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {}
  }

  /** Applies the language to translations and the html tag. */
  private apply(lang: Lang): void {
    this.translate.use(lang);
    document.documentElement.lang = lang;
  }

  /** Returns the saved or browser language. */
  private initialLang(): Lang {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'de' || saved === 'en') return saved;
    } catch {}
    return navigator.language.startsWith('de') ? 'de' : 'en';
  }
}
