import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PriorityLabelPipe } from './priority-label.pipe';

@NgModule({
    imports: [CommonModule, PriorityLabelPipe],
    exports: [CommonModule, PriorityLabelPipe],
})
export class SharedModule {}
