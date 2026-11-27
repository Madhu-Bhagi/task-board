import { PriorityLabelPipe } from './priority-label.pipe';

describe('PriorityLabelPipe', () => {
  it('maps priorities to labels', () => {
    const pipe = new PriorityLabelPipe();
    expect(pipe.transform('high')).toBe('High!');
    expect(pipe.transform('medium')).toBe('Medium');
    expect(pipe.transform('low')).toBe('Low');
  });
});
