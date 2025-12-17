import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { DashboardActions } from './dashboard.actions';
import { ProjectRiskService } from './project-risk.service';
import { DashboardService } from '../store/dashboard.service';
import { SnackbarService } from '../../services/snackbar.service';

@Injectable()
export class DashboardEffects {
  private actions$ = inject(Actions);
  private dashboardService = inject(DashboardService);
  private projectRiskService = inject(ProjectRiskService);
  private snackbar = inject(SnackbarService);

  loadProjectSummary$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadProjectSummary),
      mergeMap(() =>
        this.dashboardService.getProjectSummary().pipe(
          map((response) =>
            DashboardActions.loadProjectSummarySuccess({ summary: response.data })
          ),
          catchError((error) => {
            const errorMessage = error.error?.message || 'Failed to load project summary.';
            this.snackbar.showError(errorMessage);
            return of(
              DashboardActions.loadProjectSummaryFailure({
                error: errorMessage,
              })
            );
          })
        )
      )
    )
  );

  loadTeamPerformance$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadTeamPerformance),
      mergeMap(() =>
        this.dashboardService.getTeamPerformance().pipe(
          map((response) =>
            DashboardActions.loadTeamPerformanceSuccess({ performance: response.data })
          ),
          catchError((error) => {
            const errorMessage = error.error?.message || 'Failed to load team performance.';
            this.snackbar.showError(errorMessage);
            return of(
              DashboardActions.loadTeamPerformanceFailure({
                error: errorMessage,
              })
            );
          })
        )
      )
    )
  );

  loadProjectRisksByProjectId$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadProjectRisksByProjectID),
      mergeMap((action) =>
        this.projectRiskService
          .getProjectRisksByProjectId(action.projectId)
          .pipe(
            map((risks) =>
              DashboardActions.loadProjectRisksByProjectIDSuccess({ risks })
            ),
            catchError((error) => {
              const errorMessage = error.error?.message || 'Failed to load project risks.';
              this.snackbar.showError(errorMessage);
              return of(
                DashboardActions.loadProjectRisksByProjectIDFailure({ error: errorMessage })
              );
            })
          )
      )
    )
  );

  loadProjectRisks$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadProjectRisks),
      mergeMap(() =>
        this.projectRiskService.getProjectRisks().pipe(
          map((risks) => DashboardActions.loadProjectRisksSuccess({ risks })),
          catchError((error) => {
            const errorMessage = error.error?.message || 'Failed to load project risks.';
            this.snackbar.showError(errorMessage);
            return of(
              DashboardActions.loadProjectRisksFailure({ error: errorMessage })
            );
          })
        )
      )
    )
  );

  createProjectRisk$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.createProjectRisk),
      mergeMap((action) =>
        this.projectRiskService.createProjectRisk(action.risk).pipe(
          map((risk) => DashboardActions.createProjectRiskSuccess({ risk })),
          catchError((error) => {
            const errorMessage = error.error?.message || 'Failed to create project risk.';
            this.snackbar.showError(errorMessage);
            return of(
              DashboardActions.createProjectRiskFailure({ error: errorMessage })
            );
          })
        )
      )
    )
  );

  loadActivities$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadActivities),
      mergeMap(() =>
        this.dashboardService.getActivities().pipe(
          map((response) =>
            DashboardActions.loadActivitiesSuccess({ activities: response.data })
          ),
          catchError((error) => {
            const errorMessage = error.error?.message || 'Failed to load recent activities.';
            this.snackbar.showError(errorMessage);
            return of(
              DashboardActions.loadActivitiesFailure({ error: errorMessage })
            );
          })
        )
      )
    )
  );

  loadResourceAllocations$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadResourceAllocations),
      mergeMap(() =>
        this.dashboardService.getResourceAllocations().pipe(
          map((response) =>
            DashboardActions.loadResourceAllocationsSuccess({ resources: response.data })
          ),
          catchError((error) => {
            const errorMessage = error.error?.message || 'Failed to load resource allocations.';
            this.snackbar.showError(errorMessage);
            return of(
              DashboardActions.loadResourceAllocationsFailure({
                error: errorMessage,
              })
            );
          })
        )
      )
    )
  );

  loadBudgetOverview$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadBudgetOverview),
      mergeMap(() =>
        this.dashboardService.getBudgetOverview().pipe(
          map((response) =>
            DashboardActions.loadBudgetOverviewSuccess({ budget: response.data })
          ),
          catchError((error) => {
            const errorMessage = error.error?.message || 'Failed to load budget overview.';
            this.snackbar.showError(errorMessage);
            return of(
              DashboardActions.loadBudgetOverviewFailure({
                error: errorMessage,
              })
            );
          })
        )
      )
    )
  );
}
