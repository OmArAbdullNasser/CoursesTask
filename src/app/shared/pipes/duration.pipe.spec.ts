import { DurationPipe } from './duration.pipe';

describe('DurationPipe', () => {
  let pipe: DurationPipe;

  beforeEach(() => {
    pipe = new DurationPipe();
  });

  it('should create', () => {
    expect(pipe).toBeTruthy();
  });

  it('should transform whole hours (8 → "8h")', () => {
    expect(pipe.transform(8)).toBe('8h');
  });

  it('should transform fractional hours (1.5 → "1h 30m")', () => {
    expect(pipe.transform(1.5)).toBe('1h 30m');
  });

  it('should transform sub-hour values (0.5 → "30m")', () => {
    expect(pipe.transform(0.5)).toBe('30m');
  });

  it('should handle 0', () => {
    expect(pipe.transform(0)).toBe('0m');
  });

  it('should handle null', () => {
    expect(pipe.transform(null)).toBe('—');
  });

  it('should handle undefined', () => {
    expect(pipe.transform(undefined)).toBe('—');
  });
});
