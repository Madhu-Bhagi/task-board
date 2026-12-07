import { Component } from '@angular/core';
import { TaskService } from './core/task.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    standalone: false
})
export class AppComponent {
  title = 'Task Board';
  openCount$ = this.taskService.openCount$;

  constructor(private taskService: TaskService) {}
}
