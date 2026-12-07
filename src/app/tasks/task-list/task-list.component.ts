import { Component, OnInit } from '@angular/core';
import { Observable, combineLatest, BehaviorSubject, map } from 'rxjs';
import { Priority, Task, TaskFilter } from '../../core/task.model';
import { TaskService } from '../../core/task.service';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { PriorityLabelPipe } from '../../shared/priority-label.pipe';

@Component({
    selector: 'app-task-list',
    templateUrl: './task-list.component.html',
    styleUrls: ['./task-list.component.css'],
    imports: [FormsModule, RouterLink, AsyncPipe, PriorityLabelPipe]
})
export class TaskListComponent implements OnInit {
  readonly filters: TaskFilter[] = ['all', 'open', 'done'];
  private readonly filter$ = new BehaviorSubject<TaskFilter>('all');
  filter: TaskFilter = 'all';
  newTitle = '';
  newPriority: Priority = 'medium';
  visibleTasks$!: Observable<Task[]>;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.taskService.load();
    this.visibleTasks$ = combineLatest([this.taskService.tasks$, this.filter$]).pipe(
      map(([tasks, filter]) =>
        tasks.filter(t => (filter === 'all' ? true : filter === 'done' ? t.done : !t.done)),
      ),
    );
  }

  setFilter(filter: TaskFilter): void {
    this.filter = filter;
    this.filter$.next(filter);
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
