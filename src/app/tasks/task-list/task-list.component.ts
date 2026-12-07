import { Component, computed, signal } from '@angular/core';
import { Priority, Task, TaskFilter } from '../../core/task.model';
import { TaskService } from '../../core/task.service';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PriorityLabelPipe } from '../../shared/priority-label.pipe';

@Component({
    selector: 'app-task-list',
    templateUrl: './task-list.component.html',
    styleUrls: ['./task-list.component.css'],
    imports: [FormsModule, RouterLink, PriorityLabelPipe]
})
export class TaskListComponent {
  readonly filters: TaskFilter[] = ['all', 'open', 'done'];
  readonly filter = signal<TaskFilter>('all');
  newTitle = '';
  newPriority: Priority = 'medium';
  readonly visibleTasks = computed(() => {
    const filter = this.filter();
    return this.taskService.tasks().filter(t => (filter === 'all' ? true : filter === 'done' ? t.done : !t.done));
  });

  constructor(private taskService: TaskService) {
    this.taskService.load();
  }

  setFilter(filter: TaskFilter): void {
    this.filter.set(filter);
  }

  add(): void {
    const title = this.newTitle.trim();
    if (!title) return;
    this.taskService.add(title, this.newPriority);
    this.newTitle = '';
  }

  toggle(task: Task): void {
    this.taskService.toggle(task.id);
  }

  remove(task: Task): void {
    this.taskService.remove(task.id);
  }

  trackById(_: number, task: Task): number {
    return task.id;
  }
}
