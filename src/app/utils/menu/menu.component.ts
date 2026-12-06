import {Component, effect, ElementRef, inject, viewChild} from '@angular/core';
import {MenuService} from './menu.service';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {LanguageService} from '../i18n/language.service';
import {LanguageSwitchComponent} from '../language-switch/language-switch.component';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css'],
  standalone: true,
  imports: [RouterLink, RouterLinkActive, LanguageSwitchComponent]
})
export class MenuComponent {
  isMenuVisible = viewChild<ElementRef>('menuVisibilityCheckbox');
  googleDocsCvLink = 'https://docs.google.com/document/d/1QV6UIbGRE4uAxSeMLk8Pml2d9Esw4wX6J-UcEPIkEys/edit?usp=sharing';

  private menuService = inject(MenuService);
  t = inject(LanguageService).t;

  constructor() {
    effect(() => {
      const checkbox = this.isMenuVisible();
      const isVisible = this.menuService.menuVisibility();
      if (checkbox) {
        checkbox.nativeElement.checked = isVisible;
      }
    });
  }

  hideMenu(): void {
    const checkbox = this.isMenuVisible();
    if (checkbox) {
      checkbox.nativeElement.checked = false;
    }
    this.menuService.hideMenu();
  }
}
