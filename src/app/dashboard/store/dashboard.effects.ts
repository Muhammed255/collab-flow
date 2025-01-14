import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { DashboardActions } from './dashboard.actions';
import { DashboardService } from './dashboard.service';
import { ProjectRiskService } from './project-risk.service';

@Injectable()
export class DashboardEffects {
  loadProjectSummary$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadProjectSummary),
      mergeMap(() =>
        this.dashboardService.getProjectSummary().pipe(
          map(summary => DashboardActions.loadProjectSummarySuccess({ summary })),
          catchError(error =>
            of(DashboardActions.loadProjectSummaryFailure({
              error: error.message
            }))
          )
        )
      )
    )
  );

  loadTeamPerformance$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadTeamPerformance),
      mergeMap(() =>
        this.dashboardService.getTeamPerformance().pipe(
          map(performance => DashboardActions.loadTeamPerformanceSuccess({ performance })),
          catchError(error =>
            of(DashboardActions.loadTeamPerformanceFailure({
              error: error.message
            }))
          )
        )
      )
    )
  );

	loadProjectRisksByProjectId$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadProjectRisksByProjectID),
      mergeMap(action =>
        this.projectRiskService.getProjectRisksByProjectId(action.projectId).pipe(
          map(risks => DashboardActions.loadProjectRisksByProjectIDSuccess({ risks })),
          catchError(error =>
            of(DashboardActions.loadProjectRisksByProjectIDFailure({ error }))
          )
        )
      )
    )
  );

	loadProjectRisks$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadProjectRisks),
      mergeMap(() =>
        this.projectRiskService.getProjectRisks().pipe(
          map(risks => DashboardActions.loadProjectRisksSuccess({ risks })),
          catchError(error =>
            of(DashboardActions.loadProjectRisksFailure({ error }))
          )
        )
      )
    )
  );

  createProjectRisk$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.createProjectRisk),
      mergeMap(action =>
        this.projectRiskService.createProjectRisk(action.risk).pipe(
          map(risk => DashboardActions.createProjectRiskSuccess({ risk })),
          catchError(error =>
            of(DashboardActions.createProjectRiskFailure({ error }))
          )
        )
      )
    )
  );


	loadActivities$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadActivities),
      mergeMap(() =>
        this.dashboardService.getActivities().pipe(
          map((activities) => DashboardActions.loadActivitiesSuccess({ activities })),
          catchError((error) => of(DashboardActions.loadActivitiesFailure({ error: error.message })))
        )
      )
    )
  );

  loadResourceAllocations$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadResourceAllocations),
      mergeMap(() =>
        this.dashboardService.getResourceAllocations().pipe(
          map((resources) => DashboardActions.loadResourceAllocationsSuccess({ resources })),
          catchError((error) => of(DashboardActions.loadResourceAllocationsFailure({ error: error.message })))
        )
      )
    )
  );

  loadBudgetOverview$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadBudgetOverview),
      mergeMap(() =>
        this.dashboardService.getBudgetOverview().pipe(
          map((budget) => DashboardActions.loadBudgetOverviewSuccess({ budget })),
          catchError((error) => of(DashboardActions.loadBudgetOverviewFailure({ error: error.message })))
        )
      )
    )
  );


  constructor(
    private actions$: Actions,
    private dashboardService: DashboardService,
    private projectRiskService: ProjectRiskService
  ) {}
}