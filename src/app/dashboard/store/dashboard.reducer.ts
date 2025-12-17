import { createFeature, createReducer, on } from '@ngrx/store';
import { DashboardActions } from './dashboard.actions';
import { DashboardState } from '../dashboard.model';


const initialState: DashboardState = {
  projectSummary: null,
  teamPerformance: [],
	projectRisks: [],
  projectRisksLoading: false,
  projectRisksError: null,
	activities: [],
  resourceAllocations: [],
  budgetOverview: null,
  loading: false,
  error: null
};

export const dashboardFeature = createFeature({
  name: 'dashboard',
  reducer: createReducer(
    initialState,
    // Project Summary Reducers
    on(DashboardActions.loadProjectSummary, (state) => ({
      ...state,
      loading: true,
      error: null
    })),
    on(DashboardActions.loadProjectSummarySuccess, (state, { summary }) => ({
      ...state,
      projectSummary: summary,
      loading: false
    })),
    on(DashboardActions.loadProjectSummaryFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error
    })),
    // Team Performance Reducers
    on(DashboardActions.loadTeamPerformance, (state) => ({
      ...state,
      loading: true,
      error: null
    })),
    on(DashboardActions.loadTeamPerformanceSuccess, (state, { performance }) => ({
      ...state,
      teamPerformance: performance,
      loading: false
    })),
    on(DashboardActions.loadTeamPerformanceFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error
    })),
		on(DashboardActions.loadProjectRisks, state => ({
			...state,
			projectRisksLoading: true
		})),
		on(DashboardActions.loadProjectRisksSuccess, (state, { risks }) => ({
			...state,
			projectRisks: risks,
			projectRisksLoading: false
		})),
		on(DashboardActions.loadProjectRisksFailure, (state, { error }) => ({
			...state,
			projectRisksError: error,
			projectRisksLoading: false
		})),
		on(DashboardActions.loadActivitiesSuccess, (state, { activities }) => ({
			...state,
			activities,
			error: null,
		})),
		on(DashboardActions.loadActivitiesFailure, (state, { error }) => ({
			...state,
			error,
		})),
		on(DashboardActions.loadResourceAllocationsSuccess, (state, { resources }) => ({
			...state,
			resources,
			error: null,
		})),
		on(DashboardActions.loadResourceAllocationsFailure, (state, { error }) => ({
			...state,
			error,
		})),
		on(DashboardActions.loadBudgetOverviewSuccess, (state, { budget }) => ({
			...state,
			budget,
			error: null,
		})),
		on(DashboardActions.loadBudgetOverviewFailure, (state, { error }) => ({
			...state,
			error,
		}))
  )
});