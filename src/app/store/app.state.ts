import {
  DashboardState,
  ProjectSummary,
  TeamPerformance,
} from '../dashboard/dashboard.model';

import * as fromDashboard from '../dashboard/store/dashboard.reducer';
import { ProjectState } from '../projects/store/projects.state';
import { TaskState } from '../tasks/store/tasks.reducer';

export interface AppState {
  dashboard: DashboardState;
  projects: ProjectState;
  tasks: TaskState;
}
