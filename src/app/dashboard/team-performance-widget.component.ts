import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatListModule } from '@angular/material/list';
import { LoadingSkeletonComponent } from '../shared/loading-skeleton/loading-skeleton.component';
import { TeamPerformance } from './dashboard.model';

@Component({
  selector: 'app-team-performance-widget',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatProgressBarModule,
    MatListModule,
    LoadingSkeletonComponent,
  ],
  template: `
    <mat-card class="performance-widget-card">
      <mat-card-header>
        <mat-card-title>Team Performance</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <app-loading-skeleton *ngIf="loading; else content" height="180px" [count]="1"></app-loading-skeleton>
        <ng-template #content>
          <mat-list *ngIf="performance && performance.length > 0; else emptyState">
            <mat-list-item *ngFor="let team of performance" class="performance-item">
              <div class="team-info">
                <span class="team-name">{{ team.teamName }}</span>
                <span class="completion-rate">{{ team.completionRate }}%</span>
              </div>
              <mat-progress-bar
                mode="determinate"
                [value]="team.completionRate"
                [color]="getProgressBarColor(team.completionRate)"
              ></mat-progress-bar>
              <div class="task-count">
                {{ team.tasksCompleted }} / {{ team.tasksTotal }} tasks
              </div>
            </mat-list-item>
          </mat-list>
          <ng-template #emptyState>
            <div class="empty-state">
              <p>No team performance data available.</p>
            </div>
          </ng-template>
        </ng-template>
      </mat-card-content>
    </mat-card>
  `,
  styleUrls: ['./team-performance-widget.component.scss'],
})
export class TeamPerformanceWidgetComponent {
  @Input() performance: TeamPerformance[] | null = null;
  @Input() loading: boolean = false;

  getProgressBarColor(rate: number): 'primary' | 'accent' | 'warn' {
    if (rate < 50) return 'warn';
    if (rate < 80) return 'accent';
    return 'primary';
  }
}