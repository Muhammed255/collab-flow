import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { Store } from '@ngrx/store';

import { Task } from '../../tasks/task.model';
import * as TaskSelectors from '../../tasks/store/tasks.selectors';
import * as TaskActions from '../../tasks/store/tasks.actions';
import * as ProjectSelectors from '../../projects/store/projects.selectors';
import { MatCardModule } from '@angular/material/card';
import { TaskStatus } from '../../core/enum/task-status.enum';
import { Observable, Subscription } from 'rxjs';
import { AsyncPipe, isPlatformBrowser } from '@angular/common';
import { BarController, BarElement, CategoryScale, Chart, Legend, LinearScale, Tooltip } from 'chart.js';

@Component({
  selector: 'app-dashboard-tiles',
  standalone: true,
  imports: [MatCardModule, AsyncPipe],
  templateUrl: './dashboard-tiles.component.html',
  styleUrl: './dashboard-tiles.component.scss',
})
export class DashboardTilesComponent implements OnInit, OnDestroy {
  totalProjects$!: Observable<number>;
  totalTasks$!: Observable<number>;
  completedTasks$!: Observable<number>;
	taskStatusChart!: Chart;
  isBrowser: boolean = false;
  loading = true;
  loading$!: Observable<boolean>;
	private subscription = new Subscription();

	tasks$!: Observable<Task[]>;

  constructor(private store: Store, @Inject(PLATFORM_ID) private platformId: object) {}

  ngOnInit(): void {

		this.store.dispatch(TaskActions.loadTasks());
    this.subscription.add(
      this.loading$.subscribe((loading) => {
        this.loading = loading;
      })
    );

    this.totalProjects$ = this.store.select(
      ProjectSelectors.selectTotalProjects
    );

    this.loading$ = this.store.select(TaskSelectors.selectLoading);

    this.tasks$ = this.store.select(TaskSelectors.selectGetAllTasks);

    // Fetch total tasks
    this.totalTasks$ = this.store.select(TaskSelectors.selectTotalTasks);

    // Fetch completed tasks
    this.completedTasks$ = this.store.select(
      TaskSelectors.selectCompletedTasks
    );


		Chart.register(
      BarController,
      BarElement,
      CategoryScale,
      LinearScale,
      Tooltip,
      Legend
    );
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

	ngAfterViewInit() {
    if (!this.isBrowser) return; // Skip execution in SSR

    this.subscription.add(
      this.tasks$.subscribe((tasks) => {
        const chartData = this.processTasksForChart(tasks);
        this.renderChart(chartData.labels, chartData.data);
      })
    );
  }

  private processTasksForChart(tasks: Task[]): {
    labels: string[];
    data: number[];
  } {
    const taskCounts: Record<string, number> = {};
    tasks.forEach((task) => {
      taskCounts[task.status] = (taskCounts[task.status] || 0) + 1;
    });

    console.log('====================================');
    console.log(taskCounts, tasks);
    console.log('====================================');

    const labels = Object.keys(taskCounts);
    const data = Object.values(taskCounts);

    return { labels, data };
  }

  private renderChart(labels: string[], data: number[]): void {
    if (!this.isBrowser) return; // Prevent SSR execution

    const ctx = document.getElementById('taskStatusChart') as HTMLCanvasElement;
    if (ctx) {
      if (this.taskStatusChart) {
        this.taskStatusChart.data.labels = labels;
        this.taskStatusChart.data.datasets[0].data = data;
        this.taskStatusChart.update();
      } else {
        this.taskStatusChart = new Chart(ctx, {
          type: 'bar',
          data: {
            labels,
            datasets: [
              {
                label: 'Tasks by Status',
                data,
                backgroundColor: [
                  'rgba(255, 99, 132, 0.2)',
                  'rgba(54, 162, 235, 0.2)',
                  'rgba(75, 192, 192, 0.2)',
                  'rgba(153, 102, 255, 0.2)',
                  'rgba(255, 159, 64, 0.2)',
                ],
                borderColor: [
                  'rgba(255, 99, 132, 1)',
                  'rgba(54, 162, 235, 1)',
                  'rgba(75, 192, 192, 1)',
                  'rgba(153, 102, 255, 1)',
                  'rgba(255, 159, 64, 1)',
                ],
                borderWidth: 1,
              },
            ],
          },
          options: {
            responsive: true,
            plugins: {
              legend: {
                display: true,
                position: 'top',
              },
            },
            scales: {
              y: {
                beginAtZero: true,
              },
            },
          },
        });
      }
    }
  }

	ngOnDestroy(): void {
			this.subscription?.unsubscribe()
	}
}
