import {Component, computed, inject, signal, PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {JobInfo} from './job/job.model';
import {JobRepository} from './job/job-repository.service';
import {JobComponent} from './job/job.component';
import {FormsModule} from '@angular/forms';
import {TimelineComponent} from './timeline/timeline.component';
import {LanguageService} from '../utils/i18n/language.service';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css'],
  standalone: true,
  imports: [JobComponent, FormsModule, TimelineComponent]
})
export class ExperienceComponent {
  private platformId = inject(PLATFORM_ID);
  private jobRepository = inject(JobRepository);
  private languageService = inject(LanguageService);
  t = this.languageService.t;
  allJobs = computed(() => this.jobRepository.findAll(this.languageService.lang()));

  searchQuery = signal('');

  jobs = computed(() => {
    const query = this.searchQuery();
    if (!query.trim()) {
      return this.allJobs();
    }
    const lowerQuery = query.toLowerCase().trim();
    return this.allJobs().filter(job => this.matchesJob(job, lowerQuery));
  });

  totalJobs = computed(() => this.jobs().length);

  toJobId(job: JobInfo): string {
    return 'job-' + job.companyName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  scrollToJob(job: JobInfo): void {
    if (isPlatformBrowser(this.platformId)) {
      document.getElementById(this.toJobId(job))?.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }

  onSearch(query: string): void {
    this.searchQuery.set(query);
  }

  private matchesJob(job: JobInfo, query: string): boolean {
    return job.companyName.toLowerCase().includes(query)
      || job.position.toLowerCase().includes(query)
      || (job.description?.toLowerCase().includes(query) ?? false)
      || (job.systemArchitecture?.toLowerCase().includes(query) ?? false)
      || job.mainTechnologies.some(t => t.toLowerCase().includes(query))
      || (job.otherTechnologies?.some(t => t.toLowerCase().includes(query)) ?? false)
      || job.methodologies.some(m => m.toLowerCase().includes(query))
      || job.applicationArchitectures.some(a => a.toLowerCase().includes(query))
      || job.mainResponsibilities.some(r => r.toLowerCase().includes(query))
      || (job.additionalResponsibilities?.some(r => r.toLowerCase().includes(query)) ?? false);
  }
}
