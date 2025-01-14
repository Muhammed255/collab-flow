import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { environment } from '../../../environments/environment';
import * as ProjectActions from './projects.actions';
import { catchError, exhaustMap, map, mergeMap, of } from 'rxjs';
import { Project } from '../project.model';
import {
  ApiResponse,
  ApiResponseMessage,
} from '../../shared/api-response.interface';

@Injectable()
export class ProjectsEffects {
  private apiUrl = environment.backendUrl + 'projects/';

  loadProjects$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.loadProjects),
      mergeMap(() =>
        this.http
          .get<ApiResponse<Project[]>>(this.apiUrl + 'get-all-projects')
          .pipe(
            map(({ result }) =>
              ProjectActions.loadProjectsSuccess({ projects: result })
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
          .post<ApiResponse<Project>>(this.apiUrl + 'create-project', {
            name: project.name,
            description: project.description,
            deadline: project.deadline,
            tags: project.tags,
            members: project.members,
          })
          .pipe(
            map(({ result }) =>
              ProjectActions.addProjectSuccess({ project: result })
            ),
            catchError((error) =>
              of(ProjectActions.addProjectFailure({ error }))
            )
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
            this.apiUrl + 'update-project/' + project._id,
            {
              name: project.name,
              description: project.description,
              deadline: project.deadline,
              tags: project.tags,
              members: project.members,
            }
          )
          .pipe(
            map((response) =>
              ProjectActions.editProjectSuccess({ project: response.result })
            ),
            catchError((error) =>
              of(ProjectActions.editProjectFailure({ error }))
            )
          )
      )
    )
  );

  deleteProject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.deleteProject),
      exhaustMap(({ projectId }) =>
        this.http
          .delete<ApiResponseMessage>(
            this.apiUrl + 'delete-project/' + projectId
          )
          .pipe(
            map(() => ProjectActions.deleteProjectSuccess({ projectId })),
            catchError((error) =>
              of(ProjectActions.deleteProjectFailure({ error }))
            )
          )
      )
    )
  );

  getProjectById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.getProjectById),
      exhaustMap(({ projectId }) =>
        this.http.get<ApiResponse<Project>>(this.apiUrl + "get-project/" + projectId).pipe(
          map(({ result }) =>
            ProjectActions.getProjectByIdSuccess({ project: result })
          ),
          catchError((error) =>
            of(ProjectActions.getProjectByIdFailure({ error }))
          )
        )
      )
    )
  );

  constructor(private actions$: Actions, private http: HttpClient) {}
}
