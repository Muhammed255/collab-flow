import {
  AfterViewInit,
  Component,
  Inject,
  OnInit,
  PLATFORM_ID,
} from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable, Subscription } from 'rxjs';

import * as ProjectSelectors from '../projects/store/projects.selectors';
import * as TaskSelectors from '../tasks/store/tasks.selectors';
import { Task } from '../tasks/task.model';
import { Project } from '../projects/project.model';
import {
  AsyncPipe,
  CurrencyPipe,
  DatePipe,
  isPlatformBrowser,
  NgClass,
} from '@angular/common';
import { TaskProgressChartComponent } from './task-progress-chart/task-progress-chart.component';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';

import * as TaskActions from '../tasks/store/tasks.actions';
import { DashboardTilesComponent } from './dashboard-tiles/dashboard-tiles.component';

import { DashboardActions } from './store/dashboard.actions';
import {
  Activity,
  BudgetOverview,
  ProjectRisk,
  ProjectSummary,
  ResourceAllocation,
  TeamPerformance,
} from './dashboard.model';
import { AppState } from '../store/app.state';
import { MatButtonModule } from '@angular/material/button';
import { ProjectRiskServerity } from '../core/enum/project-risk-serverity.enum';

import { ScrollingModule } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    MatCardModule,
    MatGridListModule,
    MatIconModule,
    MatProgressBarModule,
    AsyncPipe,
    MatButtonModule,
    NgClass,
    ScrollingModule,
    DatePipe,
    CurrencyPipe,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  projectSummary$: Observable<ProjectSummary | null>;
  teamPerformance$: Observable<TeamPerformance[]>;
  projectRisks$: Observable<ProjectRisk[]>;

  recentActivities$!: Observable<Activity[]>;
  resourceAllocation$!: Observable<ResourceAllocation[]>;
  budgetTracking$!: Observable<BudgetOverview>;

  constructor(private store: Store<AppState>) {
    this.projectSummary$ = this.store.select(
      (state) => state.dashboard.projectSummary
    );
    this.teamPerformance$ = this.store.select(
      (state) => state.dashboard.teamPerformance
    );
    this.projectRisks$ = this.store.select(
      (state) => state.dashboard.projectRisks
    );
    this.recentActivities$ = this.store.select(
      (state) => state.dashboard.activities
    );
    this.resourceAllocation$ = this.store.select(
      (state) => state.dashboard.resourceAllocations
    );
    this.budgetTracking$ = this.store.select(
      (state) => state.dashboard.budgetOverview!
    );
  }

  ngOnInit() {
    // Dispatch actions to load dashboard data
    this.store.dispatch(DashboardActions.loadProjectSummary());
    this.store.dispatch(DashboardActions.loadTeamPerformance());
    this.store.dispatch(DashboardActions.loadProjectRisks());

    this.store.dispatch(DashboardActions.loadActivities());
    this.store.dispatch(DashboardActions.loadResourceAllocations());
    this.store.dispatch(DashboardActions.loadBudgetOverview());
  }

  // Utility methods for styling and interactions
  getRiskSeverityClass(severity: ProjectRiskServerity): string {
    switch (severity) {
      case ProjectRiskServerity.HIGH:
        return 'high-risk';
      case ProjectRiskServerity.MEDIUM:
        return 'medium-risk';
      case ProjectRiskServerity.LOW:
        return 'low-risk';
      default:
        return '';
    }
  }

  getProgressBarColor(completionRate: number): string {
    if (completionRate < 50) return 'warn';
    if (completionRate < 75) return 'accent';
    return 'primary';
  }

  // Quick Action Methods
  openNewProjectDialog() {
    // Implement new project dialog logic
    console.log('Open New Project Dialog');
  }

  createNewTask() {
    // Implement create task logic
    console.log('Create New Task');
  }

  escalateIssue() {
    // Implement issue escalation logic
    console.log('Escalate Issue');
  }

  generateReport() {
    // Implement report generation logic
    console.log('Generate Report');
  }

  getActivityIcon(type: string): string {
    const icons: Record<string, string> = {
      'task-created': 'add_task',
      'task-completed': 'check_circle',
      'project-updated': 'update',
    };
    return icons[type] || 'info';
  }

  getActivityIconClass(type: string): string {
    const classes: Record<string, string> = {
      'task-created': 'icon-task-created',
      'task-completed': 'icon-task-completed',
      'project-updated': 'icon-project-updated',
    };
    return classes[type] || 'icon-default';
  }

  getResourceAllocationColor(percentage: number): string {
    return percentage > 75 ? 'warn' : percentage > 50 ? 'accent' : 'primary';
  }

  getBudgetRemainingClass(budget: BudgetOverview): string {
    return budget.remaining < budget.totalBudget * 0.2 ? 'warn' : 'primary';
  }

  getBudgetRemainingIcon(budget: BudgetOverview): string {
    return budget.remaining < budget.totalBudget * 0.2 ? 'warning' : 'savings';
  }

  getBudgetProgressColor(budget: BudgetOverview): string {
    const usedPercentage = (budget.spent / budget.totalBudget) * 100;
    return usedPercentage > 75
      ? 'warn'
      : usedPercentage > 50
      ? 'accent'
      : 'primary';
  }

  calculateBudgetPercentage(budget: BudgetOverview): number {
    return +((budget.spent / budget.totalBudget) * 100).toFixed(2);
  }
}
