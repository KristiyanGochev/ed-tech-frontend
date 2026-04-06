export type AssessmentFormat = 'NUMERIC' | 'RUBRIC' | 'PASS_FAIL';

export interface NumericMetadata {
  min: number;
  max: number;
}

export interface RubricMetadata {
  criteria: string[];
  max_points_per_criteria: number;
}

export type FormatMetadata = NumericMetadata | RubricMetadata | null;

export interface ConfigResponse {
  id: string;
  school_program_id: string;
  assessment_format: AssessmentFormat;
  format_metadata: FormatMetadata;
  version: number;
  is_active: boolean;
  activated_at: string;
  deactivated_at: string | null;
}

export interface ConfigCreate {
  school_id: string;
  program_id: string;
  assessment_format: AssessmentFormat;
  format_metadata: FormatMetadata;
}

export interface AssessmentResultResponse {
  id: string;
  program_name: string;
  school_name: string;
  student_first_name: string;
  student_last_name: string;
  date: string;
  format: AssessmentFormat;
  format_metadata: FormatMetadata;
  result: Record<string, any>;
  version: number;
}

export interface AssessmentCreate {
  student_id: string;
  teacher_id: string;
  school_id: string;
  program_id: string;
  raw_result: Record<string, any>;
}

export interface SchoolResponse {
  id: string;
  name: string;
  is_active: boolean;
}

export interface ProgramResponse {
  id: string;
  name: string;
  description: string | null;
}

export interface TeacherResponse {
  id: string;
  first_name: string;
  last_name: string;
}

export interface StudentResponse {
  id: string;
  first_name: string;
  last_name: string;
  classroom_id: string;
  is_active: boolean;
  enrolled_at: string;
  left_at: string | null;
}

export interface SchoolSummary {
  school_name: string;
  avg_performance: number;
  total_students: number;
}

export interface DistrictSummaryResponse {
  program_id: string;
  program_name: string;
  schools_performance: SchoolSummary[];
  district_average: number;
}

export interface SchoolPerformance {
  school_name: string;
  avg_performance: number;
  format: AssessmentFormat;
  total_students: number;
}

export interface SchoolComparisonResponse {
  program_id: string;
  program_name: string;
  school_a: SchoolPerformance;
  school_b: SchoolPerformance;
  format_warning: string | null;
}
