import {Component, inject} from '@angular/core';
import {LanguageService} from '../utils/i18n/language.service';

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.css'],
  standalone: true,
  imports: []
})
export class EducationComponent {
  t = inject(LanguageService).t;
}
