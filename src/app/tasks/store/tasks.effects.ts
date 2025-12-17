import { Task } from './../task.model';
import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, exhaustMap, map, mergeMap, of, tap } from 'rxjs';
import { loadTasks, loadTasksSuccess } from './tasks.actions';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';

import * as TaskActions from './tasks.actions';
import { ApiResponse } from '../../shared/api-response.interface';
import { SnackbarService } from '../../services/snackbar.service';

@Injectable()
export class TaskEffects {
  private actions$ = inject(Actions);
  private http = inject(HttpClient);
  private snackbar = inject(SnackbarService);

  private apiUrl = environment.backendUrl + 'tasks/';

  loadTasks$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadTasks),
      mergeMap(() =>
        this.http
          .get<ApiResponse<Task[]>>(
            this.apiUrl + 'list'
          )
          .pipe(
            map((res) => TaskActions.loadTasksSuccess({ tasks: res.data })),
            catchError((error) => of(TaskActions.loadTasksFailure({ error })))
          )
      )
    )
  );

  addTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.addTask),
      mergeMap(({ task }) =>
        this.http
          .post<ApiResponse<Task>>(
            this.apiUrl + 'create',
            {
              title: task.title,
              description: task.description,
              dueDate: task.dueDate,
              priority: task.priority,
              status: task.status,
              projectId: task.projectId,
              assignedTo: task.assignedTo,
            }
          )
          .pipe(
            tap(() => this.snackbar.showSuccess('Task created successfully!')),
            map((res) => {
              // First, add the task success action
              const addSuccessAction = TaskActions.addTaskSuccess({
                task: res.data,
              });

              // Then, reload tasks for the project
              const reloadTasksAction = TaskActions.loadTasksByProject({
                projectId: task.projectId,
              });

              return [addSuccessAction, reloadTasksAction];
            }),
            mergeMap((actions) => actions),
            catchError((error) => {
              const errorMessage =
                error.error?.message || 'Failed to create task.';
              this.snackbar.showError(errorMessage);
              return of(TaskActions.addTaskFailure({ error: errorMessage }));
            })
          )
      )
    )
  );

  updateTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.updateTask),
      mergeMap(({ task }) =>
        this.http
          .put<ApiResponse<Task>>(
            this.apiUrl + 'update/' + task._id,
            {
              title: task.title,
              description: task.description,
              dueDate: task.dueDate,
              priority: task.priority,
              status: task.status,
              projectId: task.projectId,
              assignedTo: task.assignedTo,
            }
          )
          .pipe(
            tap(() => this.snackbar.showSuccess('Task updated successfully!')),
            map((resData) => {
              // First, update the task
              const updateSuccessAction = TaskActions.updateTaskSuccess({
                task: resData.data,
              });

              // Then, reload tasks for the project
              const reloadTasksAction = TaskActions.loadTasksByProject({
                projectId: task.projectId,
              });

              return [updateSuccessAction, reloadTasksAction];
            }),
            mergeMap((actions) => actions),
            catchError((error) => {
              const errorMessage =
                error.error?.message || 'Failed to update task.';
              this.snackbar.showError(errorMessage);
              return of(TaskActions.updateTaskFailure({ error: errorMessage }));
            })
          )
      )
    )
  );

  deleteTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.deleteTask),
      mergeMap(({ taskId, projectId }) =>
        this.http
          .delete<ApiResponse<{ message: string }>>(this.apiUrl + 'delete/' + taskId)
          .pipe(
            tap(() => this.snackbar.showSuccess('Task deleted successfully!')),
            map(() => {
              const deleteSuccessAction = TaskActions.deleteTaskSuccess({
                taskId,
              });

              // Then, reload tasks for the project
              const reloadTasksAction = TaskActions.loadTasksByProject({
                projectId: projectId,
              });

              return [deleteSuccessAction, reloadTasksAction];
            }),
            mergeMap((actions) => actions),
            catchError((error) => {
              const errorMessage =
                error.error?.message || 'Failed to delete task.';
              this.snackbar.showError(errorMessage);
              return of(TaskActions.deleteTaskFailure({ error: errorMessage }));
            })
          )
      )
    )
  );

  loadTasksByProject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.loadTasksByProject),
      exhaustMap(({ projectId }) =>
        this.http
          .get<ApiResponse<Task[]>>(
            this.apiUrl + 'project/' + projectId
          )
          .pipe(
            map(({ data }) =>
              TaskActions.loadTasksByProjectSuccess({ tasks: data })
            ),
            catchError((error) =>
              of(TaskActions.loadTasksByProjectFailure({ error }))
            )
          )
      )
    )
  );
}
