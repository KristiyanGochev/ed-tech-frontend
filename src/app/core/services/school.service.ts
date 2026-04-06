import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { SchoolResponse, ProgramResponse } from '../models';

@Injectable({ providedIn: 'root' })
export class SchoolService {
  private http = inject(HttpClient);
  private base = environment.apiBaseUrl;

  getSchools(): Observable<SchoolResponse[]> {
    return this.http.get<SchoolResponse[]>(`${this.base}/schools`);
  }

  getPrograms(): Observable<ProgramResponse[]> {
    return this.http.get<ProgramResponse[]>(`${this.base}/programs`);
  }
}
