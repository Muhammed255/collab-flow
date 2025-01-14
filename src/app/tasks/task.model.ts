import { TaskPriority } from "../core/enum/task-priority.enum";
import { TaskStatus } from "../core/enum/task-status.enum";

export interface Task {
  _id: string;
  title: string;
  description?: string;
  dueDate?: Date;
  priority: TaskPriority;
  status: TaskStatus;
	projectId: string;
  assignedTo?: string;
  createdAt: Date;
  updatedAt?: Date;
}
