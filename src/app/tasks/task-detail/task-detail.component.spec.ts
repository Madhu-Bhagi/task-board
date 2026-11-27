import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';
import { SharedModule } from '../../shared/shared.module';
import { TaskDetailComponent } from './task-detail.component';

function setup(id: string) {
  TestBed.configureTestingModule({
    imports: [HttpClientTestingModule, RouterTestingModule, SharedModule],
    declarations: [TaskDetailComponent],
    providers: [{ provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ id })) } }],
  });
  const fixture = TestBed.createComponent(TaskDetailComponent);
  fixture.detectChanges();
  TestBed.inject(HttpTestingController).expectOne('assets/tasks.json').flush([
    { id: 1, title: 'Alpha', priority: 'high', done: false },
  ]);
  fixture.detectChanges();
  return fixture.nativeElement as HTMLElement;
}

describe('TaskDetailComponent', () => {
  it('shows the task', () => {
    const el = setup('1');
    expect(el.querySelector('h2')?.textContent).toBe('Alpha');
    expect(el.textContent).toContain('Priority: High!');
    expect(el.textContent).toContain('Status: Open');
  });

  it('shows not found for an unknown id', () => {
    expect(setup('99').querySelector('.missing')?.textContent).toContain('Task not found.');
  });
});
