import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatListModule } from '@angular/material/list';
import { LoadingSkeletonComponent } from '../shared/loading-skeleton/loading-skeleton.component';
import { ResourceAllocation } from './dashboard.model';

@Component({
  selector: 'app-resource-allocation-widget',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatProgressBarModule,
    MatListModule,
    LoadingSkeletonComponent,
  ],
  template: `
    <mat-card class="resource-widget-card">
      <mat-card-header>
        <mat-card-title>Resource Allocation</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <app-loading-skeleton *ngIf="loading; else content" height="220px" [count]="1"></app-loading-skeleton>
        <ng-template #content>
          <mat-list *ngIf="resources && resources.length > 0; else emptyState">
            <mat-list-item *ngFor="let resource of resources" class="resource-item">
              <div class="resource-info">
                <span class="resource-name">{{ resource.name }}</span>
                <span class="allocation-percentage">{{ resource.allocatedPercentage }}%</span>
              </div>
              <mat-progress-bar
                mode="determinate"
                [value]="resource.allocatedPercentage"
                [color]="getAllocationColor(resource.allocatedPercentage)"
              ></mat-progress-bar>
              <div class="project-count">
                {{ resource.currentProjects }} active projects
              </div>
            </mat-list-item>
          </mat-list>
          <ng-template #emptyState>
            <div class="empty-state">
              <p>No resource allocation data available.</p>
            </div>
          </ng-template>
        </ng-template>
      </mat-card-content>
    </mat-card>
  `,
  styleUrls: ['./resource-allocation-widget.component.scss'],
})
export class ResourceAllocationWidgetComponent {
  @Input() resources: ResourceAllocation[] | null = null;
  @Input() loading: boolean = false;

  getAllocationColor(percentage: number): 'primary' | 'accent' | 'warn' {
    if (percentage > 90) return 'warn';
    if (percentage > 70) return 'accent';
    return 'primary';
  }
}