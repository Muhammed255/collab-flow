import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { LoadingSkeletonComponent } from '../shared/loading-skeleton/loading-skeleton.component';
import { Activity } from './dashboard.model';

@Component({
  selector: 'app-activities-widget',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatListModule,
    MatIconModule,
    LoadingSkeletonComponent,
  ],
  template: `
    <mat-card class="activities-widget-card">
      <mat-card-header>
        <mat-card-title>Recent Activity</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <app-loading-skeleton *ngIf="loading; else content" height="220px" [count]="1"></app-loading-skeleton>
        <ng-template #content>
          <mat-list *ngIf="activities && activities.length > 0; else emptyState">
            <mat-list-item *ngFor="let activity of activities" class="activity-item">
              <mat-icon matListItemIcon [ngClass]="'icon-' + activity.type">
                {{ getActivityIcon(activity.type) }}
              </mat-icon>
              <div matListItemTitle class="activity-description">{{ activity.description }}</div>
              <div matListItemLine class="activity-timestamp">
                {{ activity.timestamp | date:'short' }}
              </div>
            </mat-list-item>
          </mat-list>
          <ng-template #emptyState>
            <div class="empty-state">
              <p>No recent activities to display.</p>
            </div>
          </ng-template>
        </ng-template>
      </mat-card-content>
    </mat-card>
  `,
  styleUrls: ['./activities-widget.component.scss'],
})
export class ActivitiesWidgetComponent {
  @Input() activities: Activity[] | null = null;
  @Input() loading: boolean = false;

  getActivityIcon(type: 'project' | 'task'): string {
    switch (type) {
      case 'project': return 'work_outline';
      case 'task': return 'assignment_turned_in';
      default: return 'notifications';
    }
  }
}