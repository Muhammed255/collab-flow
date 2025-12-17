import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { environment } from '../../../environments/environment';
import * as ProjectActions from './projects.actions';
import { catchError, exhaustMap, map, mergeMap, of, tap } from 'rxjs';
import { Project } from '../project.model';
import { ApiResponse } from '../../shared/api-response.interface';
import { SnackbarService } from '../../services/snackbar.service';

@Injectable()
export class ProjectsEffects {

  private actions$ = inject(Actions);
  private http = inject(HttpClient);
  private snackbar = inject(SnackbarService);
  
  private apiUrl = environment.backendUrl + 'projects/';

  loadProjects$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.loadProjects),
      mergeMap(() =>
        this.http
          .get<ApiResponse<Project[]>>(this.apiUrl + 'list')
          .pipe(
            map(({ data }) =>
              ProjectActions.loadProjectsSuccess({ projects: data })
            ),
            catchError((error) =>
              of(ProjectActions.loadProjectsFailure({ error }))
            )
          )
      )
    )
  );

  addProject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.addProject),
      exhaustMap(({ project }) =>
        this.http
          .post<ApiResponse<Project>>(this.apiUrl + 'create', {
            name: project.name,
            description: project.description,
            deadline: project.deadline,
            tags: project.tags,
            members: project.members,
          })
          .pipe(
            tap(() => this.snackbar.showSuccess('Project created successfully!')),
            map(({ data }) => ProjectActions.addProjectSuccess({ project: data })),
            catchError((error) => {
              const errorMessage = error.error?.message || 'Failed to create project.';
              this.snackbar.showError(errorMessage);
              return of(
                ProjectActions.addProjectFailure({ error: errorMessage })
              );
            })
            )
          )
      )
    );

  updateProject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.editProject),
      exhaustMap(({ project }) =>
        this.http
          .put<ApiResponse<Project>>(
            this.apiUrl + 'update/' + project._id,
            {
              name: project.name,
              description: project.description,
              deadline: project.deadline,
              tags: project.tags,
              members: project.members,
            }
          )
          .pipe(
            tap(() => this.snackbar.showSuccess('Project updated successfully!')),
            map((response) => ProjectActions.editProjectSuccess({ project: response.data })),
            catchError((error) => {
              const errorMessage = error.error?.message || 'Failed to update project.';
              this.snackbar.showError(errorMessage);
              return of(
                ProjectActions.editProjectFailure({ error: errorMessage })
              );
            })
            )
          )
      )
    );

  deleteProject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.deleteProject),
      exhaustMap(({ projectId }) =>
        this.http
          .delete<ApiResponse<{ message: string }>>(
            this.apiUrl + 'delete/' + projectId
          )
          .pipe(
            tap(() => this.snackbar.showSuccess('Project deleted successfully!')),
            map(() => ProjectActions.deleteProjectSuccess({ projectId })),
            catchError((error) => {
              const errorMessage = error.error?.message || 'Failed to delete project.';
              this.snackbar.showError(errorMessage);
              return of(
                ProjectActions.deleteProjectFailure({ error: errorMessage })
              );
            })
          )
      )
    )
  );

  getProjectById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.getProjectById),
      exhaustMap(({ projectId }) =>
        this.http.get<ApiResponse<Project>>(this.apiUrl + "detail/" + projectId).pipe(
          map(({ data }) =>
            ProjectActions.getProjectByIdSuccess({ project: data })
          ),
          catchError((error) =>
            of(ProjectActions.getProjectByIdFailure({ error }))
          )
        )
      )
    )
  );

  // Load risky projects (HIGH/CRITICAL risk level)
  loadRiskyProjects$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.loadRiskyProjects),
      mergeMap(() =>
        this.http
          .get<ApiResponse<Project[]>>(this.apiUrl + 'risky')
          .pipe(
            map(({ data }) =>
              ProjectActions.loadRiskyProjectsSuccess({ projects: data })
            ),
            catchError((error) =>
              of(ProjectActions.loadRiskyProjectsFailure({ error }))
            )
          )
      )
    )
  );

}
