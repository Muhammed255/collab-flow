import { createAction, props } from '@ngrx/store';
import { Project } from '../project.model';

export const loadProjects = createAction('[Projects/API] Load Projects');
export const loadProjectsSuccess = createAction(
  '[Projects/API] Load Projects Success',
  props<{ projects: Project[] }>()
);
export const loadProjectsFailure = createAction(
  '[Projects/API] Load Projects Failure',
  props<{ error: any }>()
);

export const addProject = createAction(
  '[Projects/API] Add Project',
  props<{ project: Project }>()
);
export const addProjectSuccess = createAction(
  '[Projects/API] Add Project Success',
  props<{ project: Project }>()
);
export const addProjectFailure = createAction(
  '[Projects/API] Add Project Failure',
  props<{ error: any }>()
);

export const editProject = createAction(
  '[Projects/API] Edit Project',
  props<{ project: Project }>()
);
export const editProjectSuccess = createAction(
  '[Projects/API] Edit Project Success',
  props<{ project: Project }>()
);
export const editProjectFailure = createAction(
  '[Projects/API] Edit Project Failure',
  props<{ error: any }>()
);

export const deleteProject = createAction(
  '[Projects/API] Delete Project',
  props<{ projectId: string }>()
);
export const deleteProjectSuccess = createAction(
  '[Projects/API] Delete Project Success',
  props<{ projectId: string }>()
);
export const deleteProjectFailure = createAction(
  '[Projects/API] Delete Project Failure',
  props<{ error: any }>()
);

export const getProjectById = createAction(
  '[Projects/API] Get Project By Id',
  props<{ projectId: string }>()
);
export const getProjectByIdSuccess = createAction(
  '[Projects/API] Get Project By Id Success',
  props<{ project: Project }>()
);
export const getProjectByIdFailure = createAction(
  '[Projects/API] Get Project By Id Failure',
  props<{ error: any }>()
);

// Load Risky Projects (HIGH/CRITICAL risk level)
export const loadRiskyProjects = createAction('[Projects/API] Load Risky Projects');
export const loadRiskyProjectsSuccess = createAction(
  '[Projects/API] Load Risky Projects Success',
  props<{ projects: Project[] }>()
);
export const loadRiskyProjectsFailure = createAction(
  '[Projects/API] Load Risky Projects Failure',
  props<{ error: any }>()
);
