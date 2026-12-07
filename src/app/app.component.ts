import { Component } from '@angular/core';
import { TaskService } from './core/task.service';
import { RouterOutlet } from '@angular/router';
import { AsyncPipe } from '@angular/common';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    imports: [RouterOutlet, AsyncPipe]
})
export class AppComponent {
  title = 'Task Board';
  openCount$ = this.taskService.openCount$;

  constructor(private taskService: TaskService) {}
}
