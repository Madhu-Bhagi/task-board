import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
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

  it('loads tasks once', async () => {
    service.load();
    http.expectNone('assets/tasks.json');
    expect((await firstValueFrom(service.tasks$)).length).toBe(2);
  });

  it('counts open tasks', async () => {
    expect(await firstValueFrom(service.openCount$)).toBe(1);
  });

  it('adds with the next id', async () => {
    service.add('C', 'medium');
    const tasks = await firstValueFrom(service.tasks$);
    expect(tasks[2]).toEqual({ id: 3, title: 'C', priority: 'medium', done: false });
  });

  it('toggles and removes', async () => {
    service.toggle(1);
    expect((await firstValueFrom(service.getById(1)))?.done).toBeTrue();
    service.remove(1);
    expect(await firstValueFrom(service.getById(1))).toBeUndefined();
  });
});
