import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PriorityLabelPipe } from './priority-label.pipe';

@NgModule({
  declarations: [PriorityLabelPipe],
  imports: [CommonModule],
  exports: [CommonModule, PriorityLabelPipe],
})
export class SharedModule {}
