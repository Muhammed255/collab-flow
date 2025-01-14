import { Component, Inject, inject, OnInit } from '@angular/core';

import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { TaskStatus } from '../../core/enum/task-status.enum';
import { TaskPriority } from '../../core/enum/task-priority.enum';
import { Task } from '../task.model';
import moment from 'moment';
import { Observable } from 'rxjs';
import { Project } from '../../projects/project.model';
import { Store } from '@ngrx/store';
import { selectProjects } from '../../projects/store/projects.selectors';
import { AsyncPipe } from '@angular/common';

import * as ProjectActions from '../../projects/store/projects.actions'

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatSnackBarModule,
    MatDialogModule,
    ReactiveFormsModule,
    FormsModule,
		AsyncPipe
  ],
  templateUrl: './add-task.component.html',
  styleUrl: './add-task.component.scss',
})
export class AddTaskComponent implements OnInit {
  addTaskForm: FormGroup;
  fb = inject(FormBuilder);
  isEditMode = false;

	projects$: Observable<Project[]>;

  priorities = Object.values(TaskPriority);
  statuses = Object.values(TaskStatus);

  constructor(
    private dialogRef: MatDialogRef<AddTaskComponent>,
    @Inject(MAT_DIALOG_DATA)
    public data: { task: Task | null; projectId: string | null },
		private store: Store
  ) {
		this.projects$ = this.store.select(selectProjects);
		this.projects$.subscribe(res => {
			console.log('====================================');
			console.log("RES", res);
			console.log('====================================');
		})
    this.isEditMode = !!data;
    this.addTaskForm = this.fb.group({
      title: [
        data.task?.title || '',
        [Validators.required, Validators.minLength(3)],
      ],
      description: [data.task?.description || ''],
      priority: [data.task?.priority || '', Validators.required],
      projectId: [data.task?.projectId || '', Validators.required],
      status: [data.task?.status || '', Validators.required],
      dueDate: [
        data.task?.dueDate
          ? moment(data.task.dueDate).format('YYYY-MM-DD')
          : '',
      ],
    });
    if (data.task?.dueDate && this.isEditMode) {
      const formattedDate = moment(data.task.dueDate).format('YYYY-MM-DD');
      this.addTaskForm.patchValue({dueDate: formattedDate});
    }
  }


	ngOnInit(): void {
		this.store.dispatch(ProjectActions.loadProjects());
	}

  onSubmit(): void {
    if (this.addTaskForm.valid) {
      const formValues = { ...this.addTaskForm.value };

      // Ensure dueDate is properly formatted or null
      if (formValues.dueDate) {
        // Convert to ISO string or keep as is if already in correct format
        formValues.dueDate = moment(formValues.dueDate).toISOString();
      }

			console.log('====================================');
			console.log("Project ID",  this.data.projectId);
			console.log('====================================');


      // Merge with existing task data and add project ID
      const task = {
				...this.data.task,
        ...formValues,
        // projectId: this.data.projectId ?? formValues.projectId,
      };
			console.log('====================================');
			console.log("Form values", formValues, task);
			console.log('====================================');
      this.dialogRef.close(task); // Pass task back to the parent
    } else {
      console.error('Form is invalid');
    }
  }

  parseDateString(dateString: string): Date {
    // Handle various problematic date formats
    try {
      // First, try standard Date parsing
      const parsedDate = new Date(dateString);

      // If parsing fails, use moment for more robust parsing
      if (isNaN(parsedDate.getTime())) {
        return moment(dateString, [
          'ddd MMM DD YYYY HH:mm:ss GMT Z',
          'YYYY-MM-DDTHH:mm:ssZ',
        ]).toDate();
      }

      return parsedDate;
    } catch (error) {
      console.error('Date parsing error:', error);
      return new Date(); // Fallback to current date
    }
  }

  onCancel(): void {
    this.dialogRef.close(); // Close without passing data
  }
}
