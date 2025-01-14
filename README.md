# CollabFlow

# Folder Structure with NgRx

src/
├── app/
│   ├── dashboard/
│   │   ├── dashboard.component.ts
│   │   ├── dashboard.component.html
│   │   └── dashboard.component.scss
│   ├── tasks/
│   │   ├── task-list/
│   │   │   ├── task-list.component.ts
│   │   │   ├── task-list.component.html
│   │   │   └── task-list.component.scss
│   │   ├── task-form/
│   │   │   ├── task-form.component.ts
│   │   │   ├── task-form.component.html
│   │   │   └── task-form.component.scss
│   │   ├── state/                        <-- NgRx folder for tasks
│   │   │   ├── tasks.actions.ts
│   │   │   ├── tasks.reducer.ts
│   │   │   ├── tasks.effects.ts
│   │   │   ├── tasks.selectors.ts
│   │   │   └── tasks.state.ts
│   │   ├── task.model.ts
│   │   └── tasks.module.ts               <-- For NgRx imports (optional)
│   ├── projects/
│   │   ├── project-list/
│   │   │   ├── project-list.component.ts
│   │   │   ├── project-list.component.html
│   │   │   └── project-list.component.scss
│   │   ├── project-form/
│   │   │   ├── project-form.component.ts
│   │   │   ├── project-form.component.html
│   │   │   └── project-form.component.scss
│   │   └── state/
│   │       ├── projects.actions.ts
│   │       ├── projects.reducer.ts
│   │       ├── projects.effects.ts
│   │       ├── projects.selectors.ts
│   │       └── projects.state.ts
│   ├── shared/
│   │   ├── models/
│   │   │   ├── user.model.ts
│   │   │   └── notification.model.ts
│   │   ├── utilities/
│   │   │   └── websocket.utility.ts
│   │   └── components/
│   │       └── notification/
│   │           ├── notification.component.ts
│   │           ├── notification.component.html
│   │           └── notification.component.scss
│   ├── app-routing.module.ts
│   └── app.component.ts
└── environments/
    ├── environment.ts
    └── environment.prod.ts
