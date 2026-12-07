import { Injectable, Signal, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Priority, Task } from './task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly _tasks = signal<Task[]>([]);
  readonly tasks = this._tasks.asReadonly();
  readonly openCount = computed(() => this._tasks().filter(t => !t.done).length);
  private loaded = false;

  constructor(private http: HttpClient) {}

  load(): void {
    if (this.loaded) return;
    this.loaded = true;
    this.http.get<Task[]>('assets/tasks.json').subscribe(tasks => this._tasks.set(tasks));
  }

  getById(id: number): Signal<Task | undefined> {
    return computed(() => this._tasks().find(t => t.id === id));
  }

  add(title: string, priority: Priority): void {
    this._tasks.update(tasks => {
      const id = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
      return [...tasks, { id, title, priority, done: false }];
    });
  }

  toggle(id: number): void {
    this._tasks.update(tasks => tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  remove(id: number): void {
    this._tasks.update(tasks => tasks.filter(t => t.id !== id));
  }
}
