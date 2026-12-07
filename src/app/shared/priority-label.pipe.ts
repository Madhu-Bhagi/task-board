import { Pipe, PipeTransform } from '@angular/core';
import { Priority } from '../core/task.model';

const LABELS: Record<Priority, string> = { low: 'Low', medium: 'Medium', high: 'High!' };

@Pipe({
    name: 'priorityLabel',
    standalone: false
})
export class PriorityLabelPipe implements PipeTransform {
  transform(value: Priority): string {
    return LABELS[value] ?? value;
  }
}
