import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../task.model';
import { TaskStatus } from '../../core/enum/task-status.enum';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { DatePipe } from '@angular/common';
import { TaskPriority } from '../../core/enum/task-priority.enum';
import { MatDialog } from '@angular/material/dialog';
import { AddTaskComponent } from '../add-task/add-task.component';
import { Store } from '@ngrx/store';
import * as TaskActions from '../store/tasks.actions';

@Component({
  selector: 'app-task-display',
  standalone: true,
  imports: [MatCardModule, MatChipsModule, MatButtonModule, DatePipe],
  templateUrl: './task-display.component.html',
  styleUrls: ['./task-display.component.scss'],
})
export class TaskDisplayComponent {
  @Input() task!: Task;
  @Input() projectId: string | null = '';

  constructor(private dialog: MatDialog, private store: Store) {}

  getStatusColor(): 'primary' | 'accent' | 'warn' | 'undefined' {
    switch (this.task.status) {
      case TaskStatus.Pending:
        return 'warn';
      case TaskStatus.InProgress:
        return 'accent';
      case TaskStatus.Completed:
        return 'primary';
      case TaskStatus.Archived:
        return 'undefined';
      default:
        return 'accent';
    }
  }

  getPriorityColor(): 'primary' | 'accent' | 'warn' | 'undefined' {
    switch (this.task.priority) {
      case TaskPriority.Low:
        return 'primary';
      case TaskPriority.Medium:
        return 'accent';
      case TaskPriority.High:
        return 'warn';
      case TaskPriority.Critical:
        return 'undefined';
      default:
        return 'primary';
    }
  }

  openEditTaskDialog(task: Task): void {
    console.log('====================================');
    console.log('Proejct id', this.projectId);
    console.log('====================================');
    const dialogRef = this.dialog.open(AddTaskComponent, {
      width: '650px',
      data: { task, projectId: this.projectId },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log('Task updated:', result);
        this.store.dispatch(TaskActions.updateTask({ task: result }));
        console.log('====================================');
        console.log('skdjfs skdjbfsd ksdf', this.projectId);
        console.log('====================================');
        if (this.projectId) {
          this.store.dispatch(
            TaskActions.loadTasksByProject({ projectId: result.projectId })
          );
        } else {
          this.store.dispatch(TaskActions.loadTasks());
        }
      }
    });
  }

  onDeleteTask(taskId: string) {
    this.store.dispatch(
      TaskActions.deleteTask({ taskId, projectId: this.projectId || '' })
    );
  }
}
