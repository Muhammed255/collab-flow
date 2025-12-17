import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';
import { LoadingSkeletonComponent } from '../shared/loading-skeleton/loading-skeleton.component';
import { BudgetOverview } from './dashboard.model';

@Component({
  selector: 'app-budget-overview-widget',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatProgressBarModule,
    MatIconModule,
    LoadingSkeletonComponent,
  ],
  template: `
    <mat-card class="budget-widget-card">
      <mat-card-header>
        <mat-card-title>Budget Overview</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <app-loading-skeleton *ngIf="loading; else content" height="150px" [count]="1"></app-loading-skeleton>
        <ng-template #content>
          <div *ngIf="budget; else emptyState" class="budget-content">
            <div class="budget-summary">
              <div class="budget-item">
                <mat-icon class="icon-total">account_balance</mat-icon>
                <div class="details">
                  <span class="label">Total Budget</span>
                  <span class="value">{{ budget.totalBudget | currency }}</span>
                </div>
              </div>
              <div class="budget-item">
                <mat-icon class="icon-spent">payment</mat-icon>
                <div class="details">
                  <span class="label">Spent</span>
                  <span class="value">{{ budget.spent | currency }}</span>
                </div>
              </div>
              <div class="budget-item">
                <mat-icon class="icon-remaining">account_balance_wallet</mat-icon>
                <div class="details">
                  <span class="label">Remaining</span>
                  <span class="value">{{ budget.remaining | currency }}</span>
                </div>
              </div>
            </div>
            <div class="budget-progress">
              <mat-progress-bar
                mode="determinate"
                [value]="getBudgetPercentage()"
                [color]="getBudgetColor()"
              ></mat-progress-bar>
              <div class="progress-label">
                {{ getBudgetPercentage() | number:'1.0-1' }}% of budget utilized
              </div>
            </div>
          </div>
          <ng-template #emptyState>
            <div class="empty-state">
              <p>No budget data available.</p>
            </div>
          </ng-template>
        </ng-template>
      </mat-card-content>
    </mat-card>
  `,
  styleUrls: ['./budget-overview-widget.component.scss'],
})
export class BudgetOverviewWidgetComponent {
  @Input() budget: BudgetOverview | null = null;
  @Input() loading: boolean = false;

  getBudgetPercentage(): number {
    if (!this.budget || this.budget.totalBudget === 0) {
      return 0;
    }
    return (this.budget.spent / this.budget.totalBudget) * 100;
  }

  getBudgetColor(): 'primary' | 'accent' | 'warn' {
    const percentage = this.getBudgetPercentage();
    if (percentage > 90) return 'warn';
    if (percentage > 70) return 'accent';
    return 'primary';
  }
}