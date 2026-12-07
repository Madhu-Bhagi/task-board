import { Component, computed } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TaskService } from '../../core/task.service';
import { PriorityLabelPipe } from '../../shared/priority-label.pipe';

@Component({
    selector: 'app-task-detail',
    templateUrl: './task-detail.component.html',
    imports: [RouterLink, PriorityLabelPipe]
})
export class TaskDetailComponent {
  private readonly paramMap = toSignal(this.route.paramMap);
  readonly task = computed(() => {
    const id = Number(this.paramMap()?.get('id'));
    return this.taskService.tasks().find(t => t.id === id);
  });

  constructor(private route: ActivatedRoute, private taskService: TaskService) {
    this.taskService.load();
  }
}
