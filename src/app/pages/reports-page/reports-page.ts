import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { ReportService } from '../../core/services/report.service';
import { SchoolService } from '../../core/services/school.service';
import {
  ProgramResponse,
  SchoolResponse,
  DistrictSummaryResponse,
  SchoolComparisonResponse,
} from '../../core/models';

@Component({
  selector: 'app-reports-page',
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    MatTableModule,
    MatProgressSpinnerModule,
    MatDividerModule,
    MatIconModule,
    MatChipsModule,
  ],
  templateUrl: './reports-page.html',
  styleUrl: './reports-page.scss',
})
export class ReportsPage implements OnInit {
  private reportService = inject(ReportService);
  private schoolService = inject(SchoolService);

  programs: ProgramResponse[] = [];
  schools: SchoolResponse[] = [];

  // District Summary
  summaryProgramId: string | null = null;
  summaryResult: DistrictSummaryResponse | null = null;
  summaryLoading = signal(false);
  summaryError: string | null = null;
  summaryColumns = ['school_name', 'avg_performance', 'total_students'];

  // School Comparison
  compareProgramId: string | null = null;
  compareSchoolAId: string | null = null;
  compareSchoolBId: string | null = null;
  comparisonResult: SchoolComparisonResponse | null = null;
  compareLoading = signal(false);
  compareError: string | null = null;

  ngOnInit(): void {
    this.schoolService.getPrograms().subscribe({
      next: (programs) => (this.programs = programs),
    });
    this.schoolService.getSchools().subscribe({
      next: (schools) => (this.schools = schools),
    });
  }

  loadSummary(): void {
    if (!this.summaryProgramId) return;
    this.summaryLoading.set(true);
    this.summaryError = null;
    this.summaryResult = null;

    this.reportService.getDistrictSummary(this.summaryProgramId).subscribe({
      next: (result) => {
        this.summaryResult = result;
        this.summaryLoading.set(false);
      },
      error: () => {
        this.summaryError = 'Failed to load district summary.';
        this.summaryLoading.set(false);
      },
    });
  }

  loadComparison(): void {
    if (!this.compareProgramId || !this.compareSchoolAId || !this.compareSchoolBId) return;
    this.compareLoading.set(true);
    this.compareError = null;
    this.comparisonResult = null;

    this.reportService
      .compareSchools(this.compareProgramId, this.compareSchoolAId, this.compareSchoolBId)
      .subscribe({
        next: (result) => {
          this.comparisonResult = result;
          this.compareLoading.set(false);
        },
        error: () => {
          this.compareError =
            'Failed to load comparison. Ensure both schools have assessments for this program.';
          this.compareLoading.set(false);
        },
      });
  }

  formatPerformance(value: number): string {
    return `${(value * 100).toFixed(1)}%`;
  }
}
