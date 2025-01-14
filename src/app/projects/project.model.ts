import { ProjectStatus } from "../core/enum/project-status";

export interface Project {
  _id: string; // Backend ID
  tempId?: string; // Frontend temporary ID for optimistic updates
  name: string;
  description?: string;
  deadline?: Date;
  tags?: string[];
	status: ProjectStatus;
  members: string[]; // User IDs
  createdAt?: Date;
}
