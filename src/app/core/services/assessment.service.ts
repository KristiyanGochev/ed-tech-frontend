import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AssessmentCreate, AssessmentResultResponse } from '../models';

@Injectable({ providedIn: 'root' })
export class AssessmentService {
  private http = inject(HttpClient);
  private base = environment.apiBaseUrl;

  recordAssessment(payload: AssessmentCreate): Observable<AssessmentResultResponse> {
    return this.http.post<AssessmentResultResponse>(`${this.base}/assessments`, payload);
  }

  getStudentAssessments(studentId: string): Observable<AssessmentResultResponse[]> {
    return this.http.get<AssessmentResultResponse[]>(
      `${this.base}/assessments/student/${studentId}`
    );
  }
}
