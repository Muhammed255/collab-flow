import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Activity,
  BudgetOverview,
  ProjectSummary,
  ResourceAllocation,
  TeamPerformance,
} from '../dashboard.model';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../../shared/api-response.interface';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private apiUrl = environment.backendUrl + 'dashboard/';

  constructor(private http: HttpClient) {}

  getProjectSummary(): Observable<ApiResponse<ProjectSummary>> {
    return this.http.get<ApiResponse<ProjectSummary>>(this.apiUrl + 'project-summary');
  }

  getTeamPerformance(): Observable<ApiResponse<TeamPerformance[]>> {
    return this.http.get<ApiResponse<TeamPerformance[]>>(this.apiUrl + 'team-performance');
  }

  getActivities(): Observable<ApiResponse<Activity[]>> {
    return this.http.get<ApiResponse<Activity[]>>(this.apiUrl + 'activities');
  }

  getResourceAllocations(): Observable<ApiResponse<ResourceAllocation[]>> {
    return this.http.get<ApiResponse<ResourceAllocation[]>>(this.apiUrl + 'resources');
  }

  getBudgetOverview(): Observable<ApiResponse<BudgetOverview>> {
    return this.http.get<ApiResponse<BudgetOverview>>(this.apiUrl + 'budget');
  }
}
