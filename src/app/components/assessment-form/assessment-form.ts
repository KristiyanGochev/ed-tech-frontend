import { Component, inject, input, output, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { AssessmentService } from '../../core/services/assessment.service';
import {
  ConfigResponse,
  StudentResponse,
  AssessmentCreate,
  RubricMetadata,
  NumericMetadata
} from '../../core/models';

@Component({
  selector: 'app-assessment-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatButtonModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatChipsModule,
  ],
  templateUrl: './assessment-form.html',
  styleUrl: './assessment-form.scss',
})
export class AssessmentForm {
  private fb = inject(FormBuilder);
  private assessmentService = inject(AssessmentService);

  config = input.required<ConfigResponse>();
  students = input.required<StudentResponse[]>();
  schoolId = input.required<string>();
  programId = input.required<string>();
  teacherId = input.required<string>();

  assessmentSubmitted = output<void>();

  form!: FormGroup;
  submitting = false;
  submitError: string | null = null;
  submitSuccess = false;

  constructor() {
    effect(() => {
      const config = this.config();
      if (config) {
        this.buildForm(config);
      }
    });
  }

  private buildForm(config: ConfigResponse): void {
    this.submitError = null;
    this.submitSuccess = false;

    if (config.assessment_format === 'NUMERIC') {
      const meta = config.format_metadata as NumericMetadata;
      this.form = this.fb.group({
        studentId: ['', Validators.required],
        score: [null, [
          Validators.required,
          Validators.min(meta?.min ?? 0),
          Validators.max(meta?.max ?? 100),
        ]],
      });

    } else if (config.assessment_format === 'PASS_FAIL') {
      this.form = this.fb.group({
        studentId: ['', Validators.required],
        passed: [false],
      });

    } else if (config.assessment_format === 'RUBRIC') {
      const meta = config.format_metadata as RubricMetadata;
      const criteriaControls: Record<string, FormControl> = {};
      for (const criterion of meta.criteria) {
        criteriaControls[criterion] = new FormControl(null, [
          Validators.required,
          Validators.min(0),
          Validators.max(meta.max_points_per_criteria),
        ]);
      }
      this.form = this.fb.group({
        studentId: ['', Validators.required],
        scores: this.fb.group(criteriaControls),
      });
    }
  }

  get rubricMeta(): RubricMetadata {
    return this.config().format_metadata as RubricMetadata;
  }

  get rubricMaxPoints(): number {
    return (this.config().format_metadata as RubricMetadata)?.max_points_per_criteria ?? 5;
  }

  get numericMeta(): NumericMetadata {
    return this.config().format_metadata as NumericMetadata;
  }

  get numericMin(): number {
    return (this.config().format_metadata as NumericMetadata)?.min ?? 0;
  }

  get numericMax(): number {
    return (this.config().format_metadata as NumericMetadata)?.max ?? 100;
  }

  get scoresGroup(): FormGroup {
    return this.form.get('scores') as FormGroup;
  }

  onSubmit(): void {
    if (this.form.invalid || this.submitting) return;

    this.submitting = true;
    this.submitError = null;

    const value = this.form.value;
    const format = this.config().assessment_format;
    let raw_result: Record<string, any>;

    if (format === 'NUMERIC') {
      raw_result = { score: value.score };
    } else if (format === 'PASS_FAIL') {
      raw_result = { passed: value.passed ?? false };
    } else {
      raw_result = { scores: value.scores };
    }

    const payload: AssessmentCreate = {
      student_id: value.studentId,
      teacher_id: this.teacherId(),
      school_id: this.schoolId(),
      program_id: this.programId(),
      raw_result,
    };

    this.assessmentService.recordAssessment(payload).subscribe({
      next: () => {
        this.submitting = false;
        this.submitSuccess = true;
        this.form.reset();
        this.assessmentSubmitted.emit();
        setTimeout(() => (this.submitSuccess = false), 3000);
      },
      error: (err) => {
        this.submitting = false;
        this.submitError = err.error?.detail || 'Failed to submit assessment. Please try again.';
      },
    });
  }
}
