import { ProjectRiskServerity } from '../core/enum/project-risk-serverity.enum';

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

export interface DashboardState {
  projectSummary: ProjectSummary | null;
  teamPerformance: TeamPerformance[];
	projectRisks: ProjectRisk[];
  projectRisksLoading: boolean;
  projectRisksError: any;
	activities: Activity[];
  resources: ResourceAllocation[];
  budget: BudgetOverview | null;
  loading: boolean;
  error: string | null;
}

export interface ProjectRisk {
  _id?: string;
  title: string;
  description: string;
  severity: ProjectRiskServerity;
  projectId: string;
  isResolved?: boolean;
}


export interface Activity {
	_id: string;
  type: string;
  description: string;
  timestamp: string;
}

export interface ResourceAllocation {
	_id: string;
  name: string;
  allocatedPercentage: number;
  currentProjects: number;
}

export interface BudgetOverview {
	_id: string;
  totalBudget: number;
  spent: number;
  remaining: number;
}