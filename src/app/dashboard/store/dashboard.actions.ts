import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Activity, BudgetOverview, ProjectRisk, ProjectSummary, ResourceAllocation, TeamPerformance } from '../dashboard.model';

export const DashboardActions = createActionGroup({
  source: 'Dashboard',
  events: {
    'Load Project Summary': emptyProps(),
    'Load Project Summary Success': props<{ summary: ProjectSummary }>(),
    'Load Project Summary Failure': props<{ error: string }>(),

    'Load Team Performance': emptyProps(),
    'Load Team Performance Success': props<{ performance: TeamPerformance[] }>(),
    'Load Team Performance Failure': props<{ error: string }>(),

		'Load Project Risks By Project ID': props<{ projectId: string }>(),
    'Load Project Risks By Project ID Success': props<{ risks: ProjectRisk[] }>(),
    'Load Project Risks By Project ID Failure': props<{ error: any }>(),

    'Create Project Risk': props<{ risk: ProjectRisk }>(),
    'Create Project Risk Success': props<{ risk: ProjectRisk }>(),
    'Create Project Risk Failure': props<{ error: any }>(),

		'Load Project Risks': emptyProps(),
    'Load Project Risks Success': props<{ risks: ProjectRisk[] }>(),
    'Load Project Risks Failure': props<{ error: any }>(),

		// Activities
    'Load Activities': emptyProps(),
    'Load Activities Success': props<{ activities: Activity[] }>(),
    'Load Activities Failure': props<{ error: string }>(),

    // Resource Allocations
    'Load Resource Allocations': emptyProps(),
    'Load Resource Allocations Success': props<{ resources: ResourceAllocation[] }>(),
    'Load Resource Allocations Failure': props<{ error: string }>(),

    // Budget Overview
    'Load Budget Overview': emptyProps(),
    'Load Budget Overview Success': props<{ budget: BudgetOverview }>(),
    'Load Budget Overview Failure': props<{ error: string }>(),
  }
});