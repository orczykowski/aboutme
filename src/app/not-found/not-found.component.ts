import {Component, inject} from '@angular/core';
import {LanguageService} from '../utils/i18n/language.service';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.css'],
  standalone: true,
  imports: []
})
export class NotFoundComponent {
  t = inject(LanguageService).t;
}
