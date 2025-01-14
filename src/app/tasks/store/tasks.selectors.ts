import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TaskState, selectAllTasks } from './tasks.reducer';
import { Task } from '../task.model';
import { TaskStatus } from '../../core/enum/task-status.enum';

export const selectTaskState = createFeatureSelector<TaskState>('tasks');

export const selectAllTasksSelector = createSelector(
  selectTaskState,
  selectAllTasks
);
export const selectLoading = createSelector(
  selectTaskState,
  (state) => state.loading
);
export const selectError = createSelector(
  selectTaskState,
  (state) => state.error
);

export const selectGetAllTasks = createSelector(
  selectTaskState,
  (state: TaskState) => state.tasks
);

export const selectTasksByProject = (projectId: string) =>
  createSelector(selectTaskState, (tasksState) =>
    tasksState.tasks.filter((task) => task.projectId === projectId)
  );

export const selectTotalTasks = createSelector(
  selectAllTasksSelector,
  (tasks: Task[]) => tasks.length
);

export const selectCompletedTasks = createSelector(
  selectAllTasksSelector,
  (tasks: Task[]) =>
    tasks.filter((task) => task.status === TaskStatus.Completed).length
);
