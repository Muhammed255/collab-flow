import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProjectRisk } from '../dashboard.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProjectRiskService {
  private apiUrl = environment.backendUrl + 'project-risks/';

  constructor(private http: HttpClient) {}

  getProjectRisksByProjectId(projectId: string): Observable<ProjectRisk[]> {
    return this.http.get<ProjectRisk[]>(this.apiUrl + projectId);
  }

  createProjectRisk(risk: ProjectRisk): Observable<ProjectRisk> {
    return this.http.post<ProjectRisk>(this.apiUrl, risk);
  }

	getProjectRisks(): Observable<ProjectRisk[]> {
    return this.http.get<ProjectRisk[]>(this.apiUrl);
  }
}
