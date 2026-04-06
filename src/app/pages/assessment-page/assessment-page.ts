import { Component, OnInit, inject, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatIconModule } from '@angular/material/icon';

import { AssessmentForm } from '../../components/assessment-form/assessment-form';
import { ResultsHistory } from '../../components/results-history/results-history';

import { SchoolService } from '../../core/services/school.service';
import { ConfigurationService } from '../../core/services/configuration.service';
import { StudentService } from '../../core/services/student.service';
import { TeacherService } from '../../core/services/teacher.service';

import {
  SchoolResponse,
  ProgramResponse,
  ConfigResponse,
  StudentResponse,
  TeacherResponse,
} from '../../core/models';

@Component({
  selector: 'app-assessment-page',
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatIconModule,
    AssessmentForm,
    ResultsHistory,
  ],
  templateUrl: './assessment-page.html',
  styleUrl: './assessment-page.scss',
})
export class AssessmentPage implements OnInit {
  @ViewChild(ResultsHistory) resultsHistory!: ResultsHistory;

  private schoolService = inject(SchoolService);
  private configService = inject(ConfigurationService);
  private studentService = inject(StudentService);
  private teacherService = inject(TeacherService);

  schools: SchoolResponse[] = [];
  programs: ProgramResponse[] = [];
  teachers: TeacherResponse[] = [];
  students: StudentResponse[] = [];

  selectedSchool: SchoolResponse | null = null;
  selectedProgram: ProgramResponse | null = null;
  selectedTeacherId: string | null = null;
  selectedStudentId: string | null = null;

  activeConfig: ConfigResponse | null = null;
  configError: string | null = null;
  loadingConfig = signal(false);

  ngOnInit(): void {
    this.schoolService.getSchools().subscribe({
      next: (schools) => (this.schools = schools),
    });
    this.schoolService.getPrograms().subscribe({
      next: (programs) => (this.programs = programs),
    });
  }

  onSchoolChange(): void {
    this.selectedProgram = null;
    this.selectedTeacherId = null;
    this.selectedStudentId = null;
    this.activeConfig = null;
    this.configError = null;
    this.teachers = [];
    this.students = [];

    if (this.selectedSchool) {
      this.teacherService.getTeachersBySchool(this.selectedSchool.id).subscribe({
        next: (teachers) => (this.teachers = teachers),
      });
      this.studentService.getStudentsBySchool(this.selectedSchool.id).subscribe({
        next: (students) => (this.students = students),
      });
    }
  }

  onProgramChange(): void {
    this.selectedTeacherId = null;
    this.activeConfig = null;
    this.configError = null;

    if (this.selectedSchool && this.selectedProgram) {
      this.loadingConfig.set(true);
      this.configService
        .getActiveConfig(this.selectedSchool.id, this.selectedProgram.id)
        .subscribe({
          next: (config) => {
            this.activeConfig = config;
            this.loadingConfig.set(false);
          },
          error: () => {
            this.configError =
              'No active assessment format configured for this school and program.';
            this.loadingConfig.set(false);
          },
        });
    }
  }

  onAssessmentSubmitted(): void {
    if (this.selectedStudentId && this.resultsHistory) {
      this.resultsHistory.refresh(this.selectedStudentId);
    }
  }

  get programTooltip(): string {
    return !this.selectedSchool ? 'Select a school first' : '';
  }

  get teacherTooltip(): string {
    if (!this.selectedProgram) return 'Select a program first';
    if (this.loadingConfig()) return 'Loading program configuration...';
    if (this.configError) return 'No active format configured for this program';
    return '';
  }
}
