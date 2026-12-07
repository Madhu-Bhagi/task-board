import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { Task } from '../../core/task.model';
import { TaskService } from '../../core/task.service';
import { AsyncPipe } from '@angular/common';
import { PriorityLabelPipe } from '../../shared/priority-label.pipe';

@Component({
    selector: 'app-task-detail',
    templateUrl: './task-detail.component.html',
    imports: [RouterLink, AsyncPipe, PriorityLabelPipe]
})
export class TaskDetailComponent implements OnInit {
  task$!: Observable<Task | undefined>;

  constructor(private route: ActivatedRoute, private taskService: TaskService) {}

  ngOnInit(): void {
    this.taskService.load();
    this.task$ = this.route.paramMap.pipe(switchMap(params => this.taskService.getById(Number(params.get('id')))));
  }
}
