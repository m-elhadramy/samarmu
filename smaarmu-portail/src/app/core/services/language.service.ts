import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export type AppLang = 'fr' | 'ar';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly STORAGE_KEY = 'smarmu_lang';
  private readonly SUPPORTED: AppLang[] = ['fr', 'ar'];
  private readonly DEFAULT: AppLang     = 'fr';

  currentLang: AppLang = this.DEFAULT;

  constructor(private translate: TranslateService) {}

  /** À appeler UNE fois dans AppComponent.ngOnInit() */
  init() {
    this.translate.addLangs(this.SUPPORTED);
    this.translate.setDefaultLang(this.DEFAULT);

    const saved = localStorage.getItem(this.STORAGE_KEY) as AppLang;
    const lang  = this.SUPPORTED.includes(saved) ? saved : this.DEFAULT;
    this.apply(lang);
  }

  switchLang(lang: AppLang) {
    if (lang === this.currentLang) return;
    this.apply(lang);
  }

  toggle() {
    this.switchLang(this.currentLang === 'fr' ? 'ar' : 'fr');
  }

  get isRtl(): boolean { return this.currentLang === 'ar'; }

  private apply(lang: AppLang) {
    this.currentLang = lang;
    this.translate.use(lang);
    localStorage.setItem(this.STORAGE_KEY, lang);
    this.setDocumentDir(lang);
  }

  private setDocumentDir(lang: AppLang) {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', lang);
    document.body.classList.toggle('rtl', lang === 'ar');
    document.body.classList.toggle('ltr', lang !== 'ar');
  }
}
