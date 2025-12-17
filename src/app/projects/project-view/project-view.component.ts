import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Project } from '../project.model';
import { Task } from '../../tasks/task.model';
import * as ProjectSelectors from '../store/projects.selectors';
import * as ProjectActions from '../store/projects.actions';
import * as TaskSelectors from '../../tasks/store/tasks.selectors';
import * as TaskActions from '../../tasks/store/tasks.actions';
import { AsyncPipe, DatePipe } from '@angular/common';
import { MatChipsModule } from '@angular/material/chips';
import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { TaskDisplayComponent } from '../../tasks/task-display/task-display.component';
import { AddTaskComponent } from '../../tasks/add-task/add-task.component';
import { MatDialog } from '@angular/material/dialog';
import { ProjectStatus } from '../../core/enum/project-status';

interface ProjectViewModel {
  project?: Project;
  tasks: Task[];
  loading: boolean;
}

@Component({
  selector: 'app-project-view',
  templateUrl: './project-view.component.html',
  styleUrls: ['./project-view.component.scss'],
  standalone: true,
  imports: [
    AsyncPipe,
    MatChipsModule,
    MatListModule,
    DatePipe,
    MatProgressSpinnerModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    TaskDisplayComponent,
  ],
})
export class ProjectViewComponent implements OnInit {
  projectId!: string;
  project$!: Observable<Project | undefined>;
  tasks$!: Observable<Task[]>;

  projectStatus = ProjectStatus;

  constructor(
    private route: ActivatedRoute,
    private store: Store,
    private dialog: MatDialog,
		private router: Router
  ) {}

  ngOnInit(): void {
    // Get project ID from route parameters
    this.projectId = this.route.snapshot.paramMap.get('projectId') || '';

    this.store.dispatch(
      ProjectActions.getProjectById({ projectId: this.projectId })
    );
    // Fetch project details
    this.project$ = this.store.select(
      ProjectSelectors.selectProjectById(this.projectId)
    );

    // Dispatch action to load tasks by project
    this.store.dispatch(
      TaskActions.loadTasksByProject({ projectId: this.projectId })
    );

    // Fetch tasks for the project
    this.tasks$ = this.store.select(
      TaskSelectors.selectTasksByProject(this.projectId)
    );
  }

  openAddTaskDialog(): void {
    const dialogRef = this.dialog.open(AddTaskComponent, {
      width: '650px',
			data: {
				projectId: this.projectId
			}
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log('Task added:', result);
        const taskWithProjectId = {
					...result,
					projectId: this.projectId
				};

				// Dispatch add task action
				this.store.dispatch(TaskActions.addTask({ task: taskWithProjectId }));
				// this.store.dispatch(TaskActions.loadTasksByProject({ projectId: this.projectId }));
        // this.tasks.push({ ...result, id: Date.now().toString() });
      }
    });
  }

	goBack(): void {
		this.router.navigate(['/projects']); // Adjust the route to your projects list path
	}
}
