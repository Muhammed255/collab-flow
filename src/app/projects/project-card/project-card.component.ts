import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Project } from '../project.model';
import { ProjectStatus } from '../../core/enum/project-status';
import { RiskLevel } from '../../core/enum/risk-level.enum';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatChipsModule,
    MatIconModule,
    MatButtonModule,
  ],
  template: `
    <mat-card class="project-card" [routerLink]="['/projects', project.id]">
      <mat-card-header>
        <mat-card-title>{{ project.name }}</mat-card-title>
        <mat-card-subtitle>{{ project.description }}</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <div class="project-meta">
          <div class="meta-item">
            <mat-icon>event</mat-icon>
            <span>Created: {{ project.createdAt | date: 'mediumDate' }}</span>
          </div>
          <div class="meta-item">
            <mat-icon>task_alt</mat-icon>
            <span>0 Tasks</span>
          </div>
        </div>
        <div class="project-tags">
          <mat-chip-set>
            <!-- Tags are not available in the list view, so this will be empty -->
            <mat-chip *ngFor="let tag of project.tags">{{ tag }}</mat-chip>
          </mat-chip-set>
        </div>
      </mat-card-content>
      <mat-card-actions>
        <span class="status-chip" [ngClass]="getStatusClass(project.status)">{{
          project.status
        }}</span>
        <span class="risk-chip" [ngClass]="getRiskClass(project.riskLevel)">{{
          project.riskLevel || 'LOW'
        }}</span>
      </mat-card-actions>
    </mat-card>
  `,
  styleUrls: ['./project-card.component.scss'],
})
export class ProjectCardComponent {
  @Input() project!: Project;

  // Expose enums to the template
  ProjectStatus = ProjectStatus;
  RiskLevel = RiskLevel;

  getStatusClass(status: ProjectStatus): string {
    switch (status) {
      case ProjectStatus.IN_PROGRESS:
        return 'status-in-progress';
      case ProjectStatus.COMPLETED:
        return 'status-completed';
      case ProjectStatus.ON_HOLD:
        return 'status-on-hold';
      case ProjectStatus.CANCELLED:
        return 'status-cancelled';
      default:
        return 'status-planning';
    }
  }

  getRiskClass(risk?: RiskLevel): string {
    switch (risk) {
      case RiskLevel.HIGH:
        return 'risk-high';
      case RiskLevel.CRITICAL:
        return 'risk-critical';
      case RiskLevel.MEDIUM:
        return 'risk-medium';
      default:
        return 'risk-low';
    }
  }
}
