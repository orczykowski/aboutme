import {Component, inject, input} from '@angular/core';
import {DatePipe} from '@angular/common';
import {LanguageService} from '../i18n/language.service';

@Component({
  selector: 'date-range',
  templateUrl: './date-range.component.html',
  styleUrls: ['./date-range.component.css'],
  standalone: true,
  imports: [DatePipe]
})
export class DateRangeComponent {
  dateFrom = input<Date>();
  dateTo = input<Date>();
  t = inject(LanguageService).t;
}
