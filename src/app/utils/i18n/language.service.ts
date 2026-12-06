import {computed, effect, inject, Injectable, PLATFORM_ID, signal} from '@angular/core';
import {DOCUMENT, isPlatformBrowser} from '@angular/common';
import {Language, TRANSLATIONS} from './translations';

const STORAGE_KEY = 'lang';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly lang = signal<Language>(this.restore());
  readonly t = computed(() => TRANSLATIONS[this.lang()]);

  constructor() {
    effect(() => {
      const lang = this.lang();
      this.document.documentElement.lang = lang;
      if (this.isBrowser) {
        try {
          localStorage.setItem(STORAGE_KEY, lang);
        } catch {
          // storage unavailable - language just won't be remembered
        }
      }
    });
  }

  setLang(lang: Language): void {
    this.lang.set(lang);
  }

  private restore(): Language {
    if (!this.isBrowser) {
      return 'en';
    }
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'pl' || stored === 'en') {
        return stored;
      }
    } catch {
      // ignore
    }
    return navigator.language?.toLowerCase().startsWith('pl') ? 'pl' : 'en';
  }
}
