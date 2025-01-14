import { createFeatureSelector, createSelector } from '@ngrx/store';
import { selectAllProjects } from './projects.reducer';
import { ProjectState } from './projects.state';
import { Project } from '../project.model';

export const selectProjectState =
  createFeatureSelector<ProjectState>('projects');

export const selectProjects = createSelector(
  selectProjectState,
  selectAllProjects
);

export const selectProjectLoading = createSelector(
  selectProjectState,
  (state) => state.loading
);

export const selectProjectError = createSelector(
  selectProjectState,
  (state) => state.error
);

export const selectProjectById = (id: string) =>
  createSelector(
    selectProjectState,
    (state: ProjectState) => state.entities[id]
  );

export const selectTotalProjects = createSelector(
  selectProjects,
  (projects: Project[]) => projects.length
);
