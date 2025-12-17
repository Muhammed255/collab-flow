import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-skeleton',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="skeleton-container">
      <div
        *ngFor="let item of items"
        class="skeleton-item"
        [ngStyle]="{ height: height }"
      >
        <div class="skeleton-shimmer"></div>
      </div>
    </div>
  `,
  styles: [
    `
      .skeleton-container {
        padding: 16px;
      }

      .skeleton-item {
        background: #e0e0e0;
        margin-bottom: 16px;
        border-radius: 8px;
        position: relative;
        overflow: hidden;
      }

      .skeleton-shimmer {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(
          90deg,
          transparent,
          rgba(255, 255, 255, 0.5),
          transparent
        );
        animation: shimmer 1.5s infinite;
      }

      @keyframes shimmer {
        0% {
          transform: translateX(-100%);
        }
        100% {
          transform: translateX(100%);
        }
      }
    `,
  ],
})
export class LoadingSkeletonComponent {
  @Input() count: number = 3;
  @Input() height: string = '80px';

  get items(): number[] {
    return Array(this.count).fill(0);
  }
}
