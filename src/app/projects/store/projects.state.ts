import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { Project } from '../project.model';

export interface ProjectState extends EntityState<Project> {
  loading: boolean;
  error: string | null;
}

export const adapter: EntityAdapter<Project> = createEntityAdapter<Project>({
  selectId: (project: Project) => project._id
});

export const initialState: ProjectState = adapter.getInitialState({
  loading: false,
  error: null,
});
