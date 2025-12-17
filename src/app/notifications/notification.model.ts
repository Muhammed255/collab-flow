// Notification Models
export interface Notification {
  id: number;
  userId: number;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  readAt?: string;
}

export enum NotificationType {
  TASK_ASSIGNED = 'TASK_ASSIGNED',
  TASK_DEADLINE = 'TASK_DEADLINE',
  TASK_OVERDUE = 'TASK_OVERDUE',
  PROJECT_UPDATE = 'PROJECT_UPDATE',
  BUDGET_ALERT = 'BUDGET_ALERT',
  RISK_ALERT = 'RISK_ALERT',
  RESOURCE_ALLOCATED = 'RESOURCE_ALLOCATED',
  RESOURCE_RELEASED = 'RESOURCE_RELEASED',
  TEAM_MEMBER_ADDED = 'TEAM_MEMBER_ADDED',
  GENERAL = 'GENERAL',
}

export interface NotificationIconMap {
  icon: string;
  color: string;
}
