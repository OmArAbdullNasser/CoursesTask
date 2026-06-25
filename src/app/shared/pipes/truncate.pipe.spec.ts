import { TruncatePipe } from './truncate.pipe';

describe('TruncatePipe', () => {
  let pipe: TruncatePipe;

  beforeEach(() => {
    pipe = new TruncatePipe();
  });

  it('should create', () => {
    expect(pipe).toBeTruthy();
  });

  it('should not truncate short strings', () => {
    expect(pipe.transform('short string', 50)).toBe('short string');
  });

  it('should truncate long strings and append ... by default', () => {
    expect(pipe.transform('this is a very long string that should be truncated', 10)).toBe('this is a ...');
  });

  it('should truncate long strings and append custom suffix', () => {
    expect(pipe.transform('hello world', 5, '***')).toBe('hello***');
  });

  it('should handle empty, null, and undefined inputs', () => {
    expect(pipe.transform('')).toBe('');
    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform(undefined)).toBe('');
  });
});
