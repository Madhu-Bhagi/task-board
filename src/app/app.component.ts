import { Component } from '@angular/core';
import { TaskService } from './core/task.service';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    imports: [RouterOutlet]
})
export class AppComponent {
  title = 'Task Board';
  readonly openCount = this.taskService.openCount;

  constructor(private taskService: TaskService) {}
}
