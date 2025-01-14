import { AfterViewInit, Component } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';

@Component({
  selector: 'app-task-progress-chart',
  standalone: true,
  imports: [BaseChartDirective],
  templateUrl: './task-progress-chart.component.html',
  styleUrl: './task-progress-chart.component.scss',
})
export class TaskProgressChartComponent implements AfterViewInit {
  chartData: ChartData<'pie'> = {
    labels: ['To Do', 'In Progress', 'Completed'],
    datasets: [
      {
        data: [5, 10, 15],
        backgroundColor: ['#ffcc00', '#66bb6a', '#42a5f5'],
      },
    ],
  };

  chartOptions: ChartOptions<'pie'> = {
    responsive: true,
  };

  constructor() {
    Chart.register(
      BarController,
      BarElement,
      CategoryScale,
      LinearScale,
      Tooltip,
      Legend
    );
  }

  ngAfterViewInit(): void {
    const ctx = document.getElementById('barChart') as HTMLCanvasElement;

    if (ctx) {
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
          datasets: [
            {
              label: '# of Votes',
              data: [12, 19, 3, 5, 2, 3],
              backgroundColor: [
                'rgba(255, 99, 132, 0.2)',
                'rgba(54, 162, 235, 0.2)',
                'rgba(255, 206, 86, 0.2)',
                'rgba(75, 192, 192, 0.2)',
                'rgba(153, 102, 255, 0.2)',
                'rgba(255, 159, 64, 0.2)',
              ],
              borderColor: [
                'rgba(255, 99, 132, 1)',
                'rgba(54, 162, 235, 1)',
                'rgba(255, 206, 86, 1)',
                'rgba(75, 192, 192, 1)',
                'rgba(153, 102, 255, 1)',
                'rgba(255, 159, 64, 1)',
              ],
              borderWidth: 1,
            },
          ],
        },
        options: {
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        },
      });
    } else {
      console.error('Canvas element not found!');
    }
  }
}
