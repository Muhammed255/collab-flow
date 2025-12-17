import { ProjectStatus } from "../core/enum/project-status";
import { RiskLevel } from "../core/enum/risk-level.enum";

export interface Project {
  _id?: string; // Legacy or frontend-generated ID
  id: number; // Backend numeric ID
  tempId?: string; // Frontend temporary ID for optimistic updates
  name: string;
  description?: string;
  startDate?: Date | string;
  endDate?: Date | string;
  deadline?: Date | string;
  tags?: string[]; // Available in detail view
  status: ProjectStatus;
  ownerId?: number; // User ID of project owner
  riskLevel?: RiskLevel; // Project risk level
  members?: string[] | number[]; // User IDs, available in detail view
  createdAt?: Date | string;
  updatedAt?: Date | string;
}
