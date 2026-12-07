import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { TasksRoutingModule } from './tasks-routing.module';
import { TaskListComponent } from './task-list/task-list.component';
import { TaskDetailComponent } from './task-detail/task-detail.component';

@NgModule({
    imports: [FormsModule, TasksRoutingModule, TaskListComponent, TaskDetailComponent],
})
export class TasksModule {}
