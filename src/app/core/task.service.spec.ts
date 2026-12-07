import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TaskService } from './task.service';
import { Task } from './task.model';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

const SEED: Task[] = [
  { id: 1, title: 'A', priority: 'high', done: false },
  { id: 2, title: 'B', priority: 'low', done: true },
];

describe('TaskService', () => {
  let service: TaskService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [], providers: [provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()] });
    service = TestBed.inject(TaskService);
    http = TestBed.inject(HttpTestingController);
    service.load();
    http.expectOne('assets/tasks.json').flush(SEED);
  });

  afterEach(() => http.verify());

  it('loads tasks once', () => {
    service.load();
    http.expectNone('assets/tasks.json');
    expect(service.tasks().length).toBe(2);
  });

  it('counts open tasks', () => {
    expect(service.openCount()).toBe(1);
  });

  it('adds with the next id', () => {
    service.add('C', 'medium');
    expect(service.tasks()[2]).toEqual({ id: 3, title: 'C', priority: 'medium', done: false });
  });

  it('toggles and removes', () => {
    const task = service.getById(1);
    service.toggle(1);
    expect(task()?.done).toBeTrue();
    service.remove(1);
    expect(task()).toBeUndefined();
  });
});
