import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { StudentResponse } from '../models';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private http = inject(HttpClient);
  private base = environment.apiBaseUrl;

  getStudentsBySchool(schoolId: string): Observable<StudentResponse[]> {
    return this.http.get<StudentResponse[]>(`${this.base}/schools/${schoolId}/students`);
  }
}
