import { Injectable, computed, effect, signal } from '@angular/core';
import { Lang, SiteCopy } from '../models/site.model';
import { AR_COPY, EN_COPY } from '../data/site-copy.data';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly lang = signal<Lang>('ar');
  readonly copy = computed<SiteCopy>(() =>
    this.lang() === 'ar' ? AR_COPY : EN_COPY
  );
  readonly isRtl = computed(() => this.lang() === 'ar');

  readonly whatsappUrl = 'https://wa.me/962780649161';
  readonly emailUrl = 'mailto:omarbassam188@gmail.com';
  readonly githubUrl = 'https://github.com/OMARSALEH33';
  readonly phoneDisplay = '+962 78 064 9161';

  constructor() {
    effect(() => {
      const current = this.lang();
      if (typeof document !== 'undefined') {
        document.documentElement.lang = current;
        document.documentElement.dir = current === 'ar' ? 'rtl' : 'ltr';
      }
    });
  }

  toggle(): void {
    this.lang.update((l) => (l === 'ar' ? 'en' : 'ar'));
  }
}
