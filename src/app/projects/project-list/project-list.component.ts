import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Project } from '../project.model';
import {
  selectProjectLoading,
  selectProjects,
} from '../store/projects.selectors';

import * as ProjectActions from '../store/projects.actions';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { AsyncPipe, DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ProjectFormComponent } from '../project-form/project-form.component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [
    MatCardModule,
    MatChipsModule,
    MatButtonModule,
    DatePipe,
    AsyncPipe,
    MatIconModule,
		MatProgressSpinnerModule,
		RouterModule
  ],
  templateUrl: './project-list.component.html',
  styleUrl: './project-list.component.scss',
})
export class ProjectListComponent implements OnInit {
  projects$: Observable<Project[]>;
  loading$: Observable<boolean>;

  constructor(private store: Store, private dialog: MatDialog) {
    this.projects$ = this.store.select(selectProjects);
    this.loading$ = this.store.select(selectProjectLoading);
  }

  ngOnInit(): void {
    this.store.dispatch(ProjectActions.loadProjects());
  }

  openAddProjectDialog() {
    const dialogRef = this.dialog.open(ProjectFormComponent, {
      width: '650px',
      data: {
        /* pass any data here */
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log('Dialog result:', result);
        this.store.dispatch(ProjectActions.addProject({ project: result }));
      }
    });
  }

  editProject(project: Project) {
    const dialogRef = this.dialog.open(ProjectFormComponent, {
      width: '650px',
      data: {
        project,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log('Dialog result:', result);
        this.store.dispatch(ProjectActions.editProject({ project: result }));
      }
    });
  }

  deleteProject(projectId: string) {
    this.store.dispatch(ProjectActions.deleteProject({ projectId }));
  }
}
