import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../../shared/shared.module';
import { TaskListComponent } from './task-list.component';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('TaskListComponent', () => {
  let fixture: ComponentFixture<TaskListComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    declarations: [TaskListComponent],
    imports: [RouterTestingModule, FormsModule, SharedModule],
    providers: [provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
}).compileComponents();
    fixture = TestBed.createComponent(TaskListComponent);
    el = fixture.nativeElement;
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne('assets/tasks.json').flush([
      { id: 1, title: 'Alpha', priority: 'high', done: false },
      { id: 2, title: 'Beta', priority: 'low', done: true },
    ]);
    fixture.detectChanges();
  });

  const titles = () => Array.from(el.querySelectorAll('.tasks li a')).map(a => a.textContent?.trim());

  it('renders all tasks with priority labels', () => {
    expect(titles()).toEqual(['Alpha', 'Beta']);
    expect(el.querySelector('.tasks li strong')?.textContent).toBe('High!');
    expect(el.querySelector('.tasks li em')?.textContent).toBe('Low');
  });

  it('filters open and done tasks', () => {
    const [, open, done] = Array.from(el.querySelectorAll<HTMLButtonElement>('.filters button'));
    open.click();
    fixture.detectChanges();
    expect(titles()).toEqual(['Alpha']);
    done.click();
    fixture.detectChanges();
    expect(titles()).toEqual(['Beta']);
  });

  it('adds a task from the form', fakeAsync(() => {
    const input = el.querySelector<HTMLInputElement>('.add input')!;
    input.value = '  Gamma  ';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    tick();
    el.querySelector<HTMLButtonElement>('.add button')!.click();
    fixture.detectChanges();
    expect(titles()).toEqual(['Alpha', 'Beta', 'Gamma']);
  }));

  it('shows the empty state after removing everything', () => {
    el.querySelectorAll<HTMLButtonElement>('.tasks li button').forEach(b => b.click());
    fixture.detectChanges();
    expect(el.querySelector('.empty')?.textContent).toContain('No tasks here.');
  });
});
