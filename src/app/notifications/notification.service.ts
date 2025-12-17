import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Notification } from './notification.model';
import { ApiResponse } from '../shared/api-response.interface';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private apiUrl = environment.backendUrl + 'notifications/';

  constructor(private http: HttpClient) {}

  getAllNotifications(): Observable<ApiResponse<Notification[]>> {
    return this.http.get<ApiResponse<Notification[]>>(this.apiUrl + 'list');
  }

  getUnreadNotifications(): Observable<ApiResponse<Notification[]>> {
    return this.http.get<ApiResponse<Notification[]>>(this.apiUrl + 'list/unread');
  }

  markAsRead(notificationId: number): Observable<ApiResponse<Notification>> {
    return this.http.put<ApiResponse<Notification>>(
      this.apiUrl + `read/${notificationId}`,
      {}
    );
  }

  markAllAsRead(): Observable<ApiResponse<{ message: string; count: number }>> {
    return this.http.put<ApiResponse<{ message: string; count: number }>>(
      this.apiUrl + 'read-all',
      {}
    );
  }

  deleteNotification(notificationId: number): Observable<ApiResponse<{ message: string }>> {
    return this.http.delete<ApiResponse<{ message: string }>>(
      this.apiUrl + `delete/${notificationId}`
    );
  }
}
