import { Component, input, inject, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { AssessmentService } from '../../core/services/assessment.service';
import { AssessmentResultResponse, RubricMetadata } from '../../core/models';

@Component({
  selector: 'app-results-history',
  imports: [
    CommonModule,
    MatTableModule,
    MatCardModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatIconModule,
  ],
  templateUrl: './results-history.html',
  styleUrl: './results-history.scss',
})
export class ResultsHistory {
  private assessmentService = inject(AssessmentService);

  studentId = input<string | null>(null);

  results: AssessmentResultResponse[] = [];
  loading = signal(false);
  error: string | null = null;

  displayedColumns = ['date', 'program', 'school', 'format', 'result', 'version'];

  constructor() {
    effect(() => {
      const id = this.studentId();
      if (id) {
        this.loadResults(id);
      } else {
        this.results = [];
      }
    });
  }

  private loadResults(studentId: string): void {
    this.loading.set(true);
    this.error = null;

    this.assessmentService.getStudentAssessments(studentId).subscribe({
      next: (results) => {
        this.results = results;
        this.loading.set(false);
      },
      error: () => {
        this.error = 'Failed to load results.';
        this.loading.set(false);
      },
    });
  }

  refresh(studentId: string): void {
    this.loadResults(studentId);
  }

  formatResult(result: AssessmentResultResponse): string {
    switch (result.format) {
      case 'NUMERIC':
        return `Score: ${result.result['score']}`;
      case 'PASS_FAIL':
        return result.result['passed'] ? 'Pass' : 'Fail';
      case 'RUBRIC': {
        const scores = result.result['scores'] as Record<string, number>;
        return Object.entries(scores)
          .map(([k, v]) => `${k}: ${v}`)
          .join(' | ');
      }
      default:
        return JSON.stringify(result.result);
    }
  }

  rubricEntries(result: AssessmentResultResponse): { key: string; value: number }[] {
    const scores = result.result['scores'] as Record<string, number>;
    return Object.entries(scores).map(([key, value]) => ({ key, value }));
  }

  formatColor(format: string): string {
    switch (format) {
      case 'NUMERIC': return 'primary';
      case 'PASS_FAIL': return 'accent';
      case 'RUBRIC': return 'warn';
      default: return '';
    }
  }
}
