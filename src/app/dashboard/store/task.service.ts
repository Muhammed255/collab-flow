import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Assuming a Task model exists. If not, it should be created.
// For example: src/app/dashboard/models/task.model.ts
export interface Task {
  id: string;
  projectId: string;
  title: string;
  status: 'todo' | 'inprogress' | 'done';
  assigneeId: string;
}

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private http = inject(HttpClient);
  private apiUrl = '/api/tasks'; // Base URL for task APIs

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl);
  }

  createTask(task: Omit<Task, 'id'>): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, task);
  }
}