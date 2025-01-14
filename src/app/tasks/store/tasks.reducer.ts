import { createReducer, on } from '@ngrx/store';
import { createEntityAdapter, EntityState } from '@ngrx/entity';
import { Task } from '../task.model';
import * as TaskActions from './tasks.actions';

export interface TaskState extends EntityState<Task> {
  loading: boolean;
  error: any;
  tasks: Task[];
}

export const taskAdapter = createEntityAdapter<Task>({
  selectId: (task: Task) => task._id,
});

export const initialTaskState: TaskState = taskAdapter.getInitialState({
  loading: false,
  error: null,
  tasks: [],
});

export const taskReducer = createReducer(
  initialTaskState,
  on(TaskActions.loadTasks, (state) => ({ ...state, loading: true })),
  on(TaskActions.loadTasksSuccess, (state, { tasks }) =>
    taskAdapter.setAll(tasks, { ...state, loading: false })
  ),
  on(TaskActions.loadTasksFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  on(TaskActions.addTask, (state, { task }) => ({
    ...state,
    loading: true,
  })),
  on(TaskActions.addTaskSuccess, (state, { task }) =>
    taskAdapter.addOne(task, {
      ...state,
      loading: false,
    })
  ),
  on(TaskActions.addTaskFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(TaskActions.updateTask, (state) => ({
    ...state,
    loading: true,
  })),
  on(TaskActions.updateTaskSuccess, (state, { task }) =>
    taskAdapter.updateOne(
      { id: task._id, changes: task },
      { ...state, loading: false }
    )
  ),
  on(TaskActions.updateTaskFailure, (state, { error }) => ({
    ...state,
    error,
    loading: false,
  })),
  on(TaskActions.deleteTask, (state, { taskId }) => ({
    ...state,
    loading: true,
  })),
  on(TaskActions.deleteTaskSuccess, (state, { taskId }) =>
    taskAdapter.removeOne(taskId, { ...state, loading: false })
  ),
  on(TaskActions.deleteTaskFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(TaskActions.loadTasksByProject, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(TaskActions.loadTasksByProjectSuccess, (state, { tasks }) =>
    taskAdapter.setAll(tasks, {
      ...state,
      loading: false,
      tasks,
      error: null,
    })
  ),
  on(TaskActions.loadTasksByProjectFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  }))
);

export const { selectAll: selectAllTasks } = taskAdapter.getSelectors();
