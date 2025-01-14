import { Task } from './../task.model';
import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, exhaustMap, map, mergeMap, of } from 'rxjs';
import { loadTasks, loadTasksSuccess } from './tasks.actions';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';

import * as TaskActions from './tasks.actions';
import { ApiResponse } from '../../shared/api-response.interface';

@Injectable()
export class TaskEffects {
  private apiUrl = environment.backendUrl + 'tasks/';

  loadTasks$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadTasks),
      mergeMap(() =>
        this.http
          .get<{ message: string; result: Task[] }>(
            this.apiUrl + 'get-all-tasks'
          )
          .pipe(
            map((res) => TaskActions.loadTasksSuccess({ tasks: res.result })),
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
          .post<{ message: string; result: Task }>(
            this.apiUrl + 'create-task',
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
            map((res) => {
              // First, add the task success action
              const addSuccessAction = TaskActions.addTaskSuccess({
                task: res.result,
              });

              // Then, reload tasks for the project
              const reloadTasksAction = TaskActions.loadTasksByProject({
                projectId: task.projectId,
              });

              return [addSuccessAction, reloadTasksAction];
            }),
            mergeMap((actions) => actions),
            catchError((error) => of(TaskActions.addTaskFailure({ error })))
          )
      )
    )
  );

  updateTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.updateTask),
      mergeMap(({ task }) =>
        this.http
          .put<{ message: string; result: Task }>(
            this.apiUrl + 'update-task/' + task._id,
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
            map((resData) => {
              // First, update the task
              const updateSuccessAction = TaskActions.updateTaskSuccess({
                task: resData.result,
              });

              // Then, reload tasks for the project
              const reloadTasksAction = TaskActions.loadTasksByProject({
                projectId: task.projectId,
              });

              return [updateSuccessAction, reloadTasksAction];
            }),
            mergeMap((actions) => actions),
            catchError((error) => of(TaskActions.updateTaskFailure({ error })))
          )
      )
    )
  );

  deleteTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.deleteTask),
      mergeMap(({ taskId, projectId }) =>
        this.http
          .delete<{ message: string }>(this.apiUrl + 'delete-task/' + taskId)
          .pipe(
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
            catchError((error) => of(TaskActions.deleteTaskFailure({ error })))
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
            this.apiUrl + 'get-tasks-with-project/' + projectId
          )
          .pipe(
            map(({ result }) =>
              TaskActions.loadTasksByProjectSuccess({ tasks: result })
            ),
            catchError((error) =>
              of(TaskActions.loadTasksByProjectFailure({ error }))
            )
          )
      )
    )
  );

  constructor(private actions$: Actions, private http: HttpClient) {}
}
