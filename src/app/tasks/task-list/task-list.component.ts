import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Task } from '../task.model';
import { TaskPriority } from '../../core/enum/task-priority.enum';
import { TaskStatus } from '../../core/enum/task-status.enum';
import { TaskDisplayComponent } from '../task-display/task-display.component';
import { MatDialog } from '@angular/material/dialog';
import { AddTaskComponent } from '../add-task/add-task.component';
import { MatButtonModule } from '@angular/material/button';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import {
  selectAllTasksSelector,
  selectLoading,
} from '../store/tasks.selectors';
import * as TaskActions from '../store/tasks.actions';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [RouterModule, TaskDisplayComponent, MatButtonModule, AsyncPipe],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss',
})
export class TaskListComponent {
  tasks$: Observable<Task[]>;
  loading$: Observable<boolean>;

  constructor(private dialog: MatDialog, private store: Store) {
    this.tasks$ = this.store.select(selectAllTasksSelector);
    this.loading$ = this.store.select(selectLoading);

    // Load tasks on initialization
    this.store.dispatch(TaskActions.loadTasks());
  }

  openAddTaskDialog(): void {
    const dialogRef = this.dialog.open(AddTaskComponent, {
      width: '650px',
			data: {
				task: null,
				projectId: null
			}
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log('Task added:', result);
        this.store.dispatch(TaskActions.addTask({ task: result }));
        // this.tasks.push({ ...result, id: Date.now().toString() });
      }
    });
  }
}
