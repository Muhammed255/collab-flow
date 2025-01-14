import { createAction, props } from '@ngrx/store';
import { Task } from '../task.model';

export const loadTasks = createAction('[Task/API] Load Tasks');

export const loadTasksSuccess = createAction(
  '[Task/API] Load Tasks Success',
  props<{ tasks: Task[] }>()
);

export const loadTasksFailure = createAction(
  '[Task/API] Load Tasks Failure',
  props<{ error: any }>()
);

export const loadTasksByProject = createAction(
  '[Task/API] Load Tasks By Project',
  props<{ projectId: string }>()
);

export const loadTasksByProjectSuccess = createAction(
  '[Task/API] Load Tasks By Project Success',
  props<{ tasks: Task[] }>()
);

export const loadTasksByProjectFailure = createAction(
  '[Task/API] Load Tasks By Project Failure',
  props<{ error: any }>()
);

export const addTask = createAction(
  '[Task/API] Add Task',
  props<{ task: Task }>()
);

export const addTaskSuccess = createAction(
  '[Task/API] Add Task Success',
  props<{ task: Task }>()
);

export const addTaskFailure = createAction(
  '[Task/API] Add Task Failure',
  props<{ error: any }>()
);

export const updateTask = createAction(
  '[Task/API] Update Task',
  props<{ task: Task }>()
);

export const updateTaskSuccess = createAction(
  '[Task/API] Update Task Success',
  props<{ task: Task }>()
);

export const updateTaskFailure = createAction(
  '[Task/API] Update Task Failure',
  props<{ error: any }>()
);

export const deleteTask = createAction(
  '[Task/API] Delete Task',
  props<{ taskId: string, projectId: string }>()
);

export const deleteTaskSuccess = createAction(
  '[Task/API] Delete Task Success',
  props<{ taskId: string }>()
);

export const deleteTaskFailure = createAction(
  '[Task/API] Delete Task Failure',
  props<{ error: any }>()
);
