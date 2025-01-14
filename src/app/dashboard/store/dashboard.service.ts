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

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private apiUrl = environment.backendUrl + 'dashboard/';

  constructor(private http: HttpClient) {}

  getProjectSummary(): Observable<ProjectSummary> {
    return this.http.get<ProjectSummary>(this.apiUrl + 'project-summary');
  }

  getTeamPerformance(): Observable<TeamPerformance[]> {
    return this.http.get<TeamPerformance[]>(this.apiUrl + 'team-performance');
  }

  getActivities(): Observable<Activity[]> {
    return this.http.get<Activity[]>(this.apiUrl + 'activities');
  }

  getResourceAllocations(): Observable<ResourceAllocation[]> {
    return this.http.get<ResourceAllocation[]>(this.apiUrl + 'resources');
  }

  getBudgetOverview(): Observable<BudgetOverview> {
    return this.http.get<BudgetOverview>(this.apiUrl + 'budget');
  }
}
