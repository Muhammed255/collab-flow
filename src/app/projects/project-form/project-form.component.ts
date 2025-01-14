import {
  Component,
  ElementRef,
  inject,
  Inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
  FormControl,
} from '@angular/forms';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from '@angular/material/dialog';
import { Project } from '../project.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipInputEvent, MatChipsModule } from '@angular/material/chips';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {
  MatAutocompleteModule,
  MatAutocompleteSelectedEvent,
} from '@angular/material/autocomplete';
import { RouterModule } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { map, Observable, startWith } from 'rxjs';
import { LiveAnnouncer } from '@angular/cdk/a11y';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [
    MatDialogModule,
    MatFormFieldModule,
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatDatepickerModule,
    MatChipsModule,
    MatSelectModule,
    MatIconModule,
    MatButtonModule,
    RouterModule,
    MatAutocompleteModule,
    AsyncPipe,
  ],
  templateUrl: './project-form.component.html',
  styleUrl: './project-form.component.scss',
})
export class ProjectFormComponent implements OnInit {
  projectForm!: FormGroup;
  isEdit = false;
  availableMembers = [
    { id: 1, name: 'John Doe', avatar: 'face' },
    { id: 2, name: 'Jane Smith', avatar: 'person' },
    { id: 3, name: 'Alex Johnson', avatar: 'emoji_people' },
  ];

  separatorKeysCodes: number[] = [ENTER, COMMA];
  tagCtrl = new FormControl('');
  filteredTags: Observable<string[]>;
  tags: string[] = ['Lemon'];
  alltags: string[] = ['Apple', 'Lemon', 'Lime', 'Orange', 'Strawberry'];

  @ViewChild('tagInput') tagInput!: ElementRef<HTMLInputElement>;

  announcer = inject(LiveAnnouncer);

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<ProjectFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { project: Project | null }
  ) {
    this.filteredTags = this.tagCtrl.valueChanges.pipe(
      startWith(null),
      map((tag: string | null) =>
        tag ? this._filter(tag) : this.alltags.slice()
      )
    );
  }

  ngOnInit(): void {
    this.isEdit = !!this.data.project;

    this.projectForm = this.fb.group({
      name: [this.data.project?.name || '', [Validators.required]],
      description: [
        this.data.project?.description || '',
        [Validators.required],
      ],
      deadline: [this.data.project?.deadline || '', Validators.required],
      tags: [this.data.project?.tags || []],
      members: [this.data.project?.members || []],
    });

    if (this.data.project?.tags) {
      this.tags = [...this.data.project.tags];
    }
  }

  addTag(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();

    if (value) {
      this.tags.push(value);
    }

    // Clear the input value
    event.chipInput!.clear();

    this.tagCtrl.setValue(null);
  }

  removeTag(tag: string): void {
    const index = this.tags.indexOf(tag);

    if (index >= 0) {
      this.tags.splice(index, 1);

      this.announcer.announce(`Removed ${tag}`);
    }
  }

  selected(event: MatAutocompleteSelectedEvent): void {
    this.tags.push(event.option.viewValue);
    this.tagInput.nativeElement.value = '';
    this.tagCtrl.setValue(null);
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();

    return this.alltags.filter((tag) =>
      tag.toLowerCase().includes(filterValue)
    );
  }

  saveProject(): void {
    if (this.projectForm.valid) {
      const project: Project = {
				...this.data.project,
        ...this.projectForm.value,
				tags: this.tags,
        _id: this.isEdit ? this.data.project?._id : null, // Ensure `id` is handled properly for edits
      };
      this.dialogRef.close(project);
    }
  }
}
