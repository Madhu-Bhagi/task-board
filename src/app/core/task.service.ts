import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { Priority, Task } from './task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly tasksSubject = new BehaviorSubject<Task[]>([]);
  readonly tasks$: Observable<Task[]> = this.tasksSubject.asObservable();
  readonly openCount$ = this.tasks$.pipe(map(tasks => tasks.filter(t => !t.done).length));
  private loaded = false;

  constructor(private http: HttpClient) {}

  load(): void {
    if (this.loaded) return;
    this.loaded = true;
    this.http.get<Task[]>('assets/tasks.json').subscribe(tasks => this.tasksSubject.next(tasks));
  }

  getById(id: number): Observable<Task | undefined> {
    return this.tasks$.pipe(map(tasks => tasks.find(t => t.id === id)));
  }

  add(title: string, priority: Priority): void {
    const tasks = this.tasksSubject.value;
    const id = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
    this.tasksSubject.next([...tasks, { id, title, priority, done: false }]);
  }

  toggle(id: number): void {
    this.tasksSubject.next(this.tasksSubject.value.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  remove(id: number): void {
    this.tasksSubject.next(this.tasksSubject.value.filter(t => t.id !== id));
  }
}
