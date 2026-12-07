import { Component } from '@angular/core';
import { TaskService } from './core/task.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    standalone: false
})
export class AppComponent {
  title = 'Task Board';
  
  openCount = toSignal(this.taskService.openCount$ , {initialValue:0});

  constructor(private taskService: TaskService) {}
}
