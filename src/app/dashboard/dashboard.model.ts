import { RiskLevel } from '../core/enum/risk-level.enum';

export interface ProjectSummary {
  totalProjects: number;
  activeProjects: number;
  completedProjects: number;
  pendingTasks: number;
}

export interface TeamPerformance {
  teamName: string;
  completionRate: number;
  tasksCompleted: number;
  tasksTotal: number;
}

export interface Activity {
  id: number;
  type: 'project' | 'task';
  description: string;
  timestamp: Date | string;
}

export interface ResourceAllocation {
  id: number;
  name: string;
  allocatedPercentage: number;
  currentProjects: number;
}

export interface BudgetOverview {
  totalBudget: number;
  spent: number;
  remaining: number;
}

export interface ProjectRisk {
  id: number;
  name: string;
  riskLevel: RiskLevel;
  assessmentDate: Date;
  findings: string;
}

export interface DashboardState {
  projectSummary: ProjectSummary | null;
  teamPerformance: TeamPerformance[];
  activities: Activity[];
  resourceAllocations: ResourceAllocation[];
  projectRisksLoading: boolean;
  projectRisksError: string | null;
  budgetOverview: BudgetOverview | null;
  projectRisks: ProjectRisk[];
  loading: boolean;
  error: string | null;
}