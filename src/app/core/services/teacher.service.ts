import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { TeacherResponse } from '../models';

@Injectable({ providedIn: 'root' })
export class TeacherService {
  private http = inject(HttpClient);
  private base = environment.apiBaseUrl;

  getTeachersBySchool(schoolId: string): Observable<TeacherResponse[]> {
    return this.http.get<TeacherResponse[]>(`${this.base}/schools/${schoolId}/teachers`);
  }
}
