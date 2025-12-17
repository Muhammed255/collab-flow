import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProjectRisk } from '../dashboard.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProjectRiskService {
  private apiUrl = environment.backendUrl + 'risk/';

  constructor(private http: HttpClient) {}

  getProjectRisksByProjectId(projectId: string): Observable<ProjectRisk[]> {
    return this.http.get<ProjectRisk[]>(this.apiUrl + 'assessment/list/project/' + projectId);
  }

  createProjectRisk(risk: ProjectRisk): Observable<ProjectRisk> {
    return this.http.post<ProjectRisk>(this.apiUrl + 'assessment/create', risk);
  }

	getProjectRisks(): Observable<ProjectRisk[]> {
    return this.http.get<ProjectRisk[]>(environment.backendUrl + 'dashboard/project-risks');
  }
}
