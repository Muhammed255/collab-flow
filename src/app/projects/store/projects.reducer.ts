import { createReducer, on } from '@ngrx/store';
import { adapter, initialState, ProjectState } from './projects.state';
import * as ProjectActions from './projects.actions';

export const projectReducer = createReducer(
  initialState,
  on(ProjectActions.loadProjects, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(ProjectActions.loadProjectsSuccess, (state, { projects }) =>
    adapter.setAll(projects, { ...state, loading: false })
  ),
  on(ProjectActions.loadProjectsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(ProjectActions.addProject, (state) => ({
    ...state,
    loading: true,
  })),
  on(ProjectActions.addProjectSuccess, (state, { project }) =>
    adapter.addOne(project, { ...state, loading: false })
  ),
  on(ProjectActions.addProjectFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(ProjectActions.editProject, (state, { project }) => ({
    ...state,
    loading: true,
  })),
  on(ProjectActions.editProjectSuccess, (state, { project }) =>
    adapter.updateOne(
      { id: project._id, changes: project },
      { ...state, loading: false }
    )
  ),
  on(ProjectActions.editProjectFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(ProjectActions.deleteProject, (state, { projectId }) => ({
    ...state,
    loading: true,
  })),
  on(ProjectActions.deleteProjectSuccess, (state, { projectId }) =>
    adapter.removeOne(projectId, { ...state, loading: false })
  ),
  on(ProjectActions.deleteProjectFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(ProjectActions.getProjectById, (state) => ({
    ...state,
    loading: true,
  })),
  on(ProjectActions.getProjectByIdSuccess, (state, { project }) => ({
    ...state,
    entities: { ...state.entities, [project._id]: project },
    loading: false,
  })),
  on(ProjectActions.getProjectByIdFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  }))
);

// Export adapter selectors
export const {
  selectAll: selectAllProjects,
  selectEntities: selectProjectEntities,
} = adapter.getSelectors();
