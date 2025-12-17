import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { LoadingSkeletonComponent } from '../shared/loading-skeleton/loading-skeleton.component';
import { ProjectSummary } from './dashboard.model';

@Component({
  selector: 'app-project-summary-widget',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, LoadingSkeletonComponent],
  template: `
    <mat-card class="summary-widget-card">
      <mat-card-header>
        <mat-card-title>Project Summary</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <app-loading-skeleton *ngIf="loading; else content" height="120px" [count]="1"></app-loading-skeleton>
        <ng-template #content>
          <div class="summary-grid" *ngIf="summary">
            <div class="summary-item">
              <mat-icon class="icon-total">workspaces</mat-icon>
              <div class="data">
                <span class="value">{{ summary.totalProjects }}</span>
                <span class="label">Total Projects</span>
              </div>
            </div>
            <div class="summary-item">
              <mat-icon class="icon-active">sync</mat-icon>
              <div class="data">
                <span class="value">{{ summary.activeProjects }}</span>
                <span class="label">Active</span>
              </div>
            </div>
            <div class="summary-item">
              <mat-icon class="icon-completed">check_circle</mat-icon>
              <div class="data">
                <span class="value">{{ summary.completedProjects }}</span>
                <span class="label">Completed</span>
              </div>
            </div>
            <div class="summary-item">
              <mat-icon class="icon-pending">pending_actions</mat-icon>
              <div class="data">
                <span class="value">{{ summary.pendingTasks }}</span>
                <span class="label">Pending Tasks</span>
              </div>
            </div>
          </div>
          <div *ngIf="!summary" class="empty-state">
            <p>No summary data available.</p>
          </div>
        </ng-template>
      </mat-card-content>
    </mat-card>
  `,
  styleUrls: ['./project-summary-widget.component.scss'],
})
export class ProjectSummaryWidgetComponent {
  @Input() summary: ProjectSummary | null = null;
  @Input() loading: boolean = false;
}