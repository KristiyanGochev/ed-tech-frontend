import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { DistrictSummaryResponse, SchoolComparisonResponse } from '../models';

@Injectable({ providedIn: 'root' })
export class ReportService {
  private http = inject(HttpClient);
  private base = environment.apiBaseUrl;

  getDistrictSummary(programId: string): Observable<DistrictSummaryResponse> {
    return this.http.get<DistrictSummaryResponse>(
      `${this.base}/reports/district/summary?program_id=${programId}`
    );
  }

  compareSchools(
    programId: string,
    schoolAId: string,
    schoolBId: string
  ): Observable<SchoolComparisonResponse> {
    return this.http.get<SchoolComparisonResponse>(
      `${this.base}/reports/district/compare?program_id=${programId}&school_a=${schoolAId}&school_b=${schoolBId}`
    );
  }
}
