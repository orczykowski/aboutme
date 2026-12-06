import {Component, inject} from '@angular/core';
import {LanguageService} from '../i18n/language.service';
import {Language} from '../i18n/translations';

@Component({
  selector: 'app-language-switch',
  templateUrl: './language-switch.component.html',
  styleUrls: ['./language-switch.component.css'],
  standalone: true,
})
export class LanguageSwitchComponent {
  private languageService = inject(LanguageService);
  t = this.languageService.t;
  lang = this.languageService.lang;

  readonly options: {lang: Language; label: string; flag: string}[] = [
    {lang: 'pl', label: 'Polski', flag: 'assets/flags/pl.svg'},
    {lang: 'en', label: 'English', flag: 'assets/flags/gb.svg'},
  ];

  setLang(lang: Language): void {
    this.languageService.setLang(lang);
  }
}
