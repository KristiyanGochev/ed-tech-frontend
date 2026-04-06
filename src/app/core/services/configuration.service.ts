import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ConfigCreate, ConfigResponse } from '../models';

@Injectable({ providedIn: 'root' })
export class ConfigurationService {
  private http = inject(HttpClient);
  private base = environment.apiBaseUrl;

  getActiveConfig(schoolId: string, programId: string): Observable<ConfigResponse> {
    return this.http.get<ConfigResponse>(
      `${this.base}/schools/${schoolId}/programs/${programId}/active-config`
    );
  }

  createConfiguration(payload: ConfigCreate): Observable<ConfigResponse> {
    return this.http.post<ConfigResponse>(`${this.base}/configurations`, payload);
  }
}
