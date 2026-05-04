const {
  // String
  capitalize,
  trim,
  camelCase,
  // Array
  chunk,
  flatten,
  unique,
  // Object
  pick,
  omit,
  merge,
  // Date
  formatDate,
  parseDate,
  isWeekend,
  // Validation
  isEmail,
  isURL,
  isStrongPassword,
  // Function
  debounce,
  throttle,
} = require('../index');

describe('String utilities', () => {
  test('capitalize', () => {
    expect(capitalize('hello world')).toBe('Hello World');
    expect(capitalize('HELLO WORLD')).toBe('Hello World');
    expect(capitalize('')).toBe('');
    expect(capitalize('a')).toBe('A');
    expect(capitalize(null)).toBe('');
    expect(capitalize(123)).toBe('');
  });

  test('trim', () => {
    expect(trim('  hello  ')).toBe('hello');
    expect(trim('hello')).toBe('hello');
    expect(trim('')).toBe('');
    expect(trim(null)).toBe('');
    expect(trim(123)).toBe('');
  });

  test('camelCase', () => {
    expect(camelCase('hello world')).toBe('helloWorld');
    expect(camelCase('Hello World')).toBe('helloWorld');
    expect(camelCase('hello-world')).toBe('helloWorld');
    expect(camelCase('hello_world')).toBe('helloWorld');
    expect(camelCase('')).toBe('');
    expect(camelCase(null)).toBe('');
  });
});

describe('Array utilities', () => {
  test('chunk', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(chunk([1, 2, 3, 4, 5], 3)).toEqual([[1, 2, 3], [4, 5]]);
    expect(chunk([], 2)).toEqual([]);
    expect(chunk([1, 2, 3], 0)).toEqual([]);
    expect(chunk(null, 2)).toEqual([]);
  });

  test('flatten', () => {
    expect(flatten([1, [2, [3, [4]], 5]])).toEqual([1, 2, 3, 4, 5]);
    expect(flatten([1, 2, 3])).toEqual([1, 2, 3]);
    expect(flatten([])).toEqual([]);
    expect(flatten(null)).toEqual([]);
  });

  test('unique', () => {
    expect(unique([1, 2, 2, 3, 4, 4, 5])).toEqual([1, 2, 3, 4, 5]);
    expect(unique(['a', 'b', 'a', 'c'])).toEqual(['a', 'b', 'c']);
    expect(unique([])).toEqual([]);
    expect(unique(null)).toEqual([]);
  });
});

describe('Object utilities', () => {
  test('pick', () => {
    const obj = { a: 1, b: 2, c: 3 };
    expect(pick(obj, ['a', 'c'])).toEqual({ a: 1, c: 3 });
    expect(pick(obj, [])).toEqual({});
    expect(pick(obj, ['d'])).toEqual({});
    expect(pick(null, ['a'])).toEqual({});
    expect(pick(obj, null)).toEqual({});
  });

  test('omit', () => {
    const obj = { a: 1, b: 2, c: 3 };
    expect(omit(obj, ['a', 'c'])).toEqual({ b: 2 });
    expect(omit(obj, [])).toEqual({ a: 1, b: 2, c: 3 });
    expect(omit(obj, ['d'])).toEqual({ a: 1, b: 2, c: 3 });
    expect(omit(null, ['a'])).toEqual({});
    expect(omit(obj, null)).toEqual({ a: 1, b: 2, c: 3 });
  });

  test('merge', () => {
    const obj1 = { a: 1, b: 2 };
    const obj2 = { b: 3, c: 4 };
    const obj3 = { d: 5 };
    expect(merge(obj1, obj2, obj3)).toEqual({ a: 1, b: 3, c: 4, d: 5 });
    expect(merge({})).toEqual({});
    expect(merge()).toEqual({});
  });
});

describe('Date utilities', () => {
  test('formatDate', () => {
    const date = new Date(2026, 4, 5, 12, 30, 45); // May 5, 2026 12:30:45
    expect(formatDate(date, 'YYYY-MM-DD')).toBe('2026-05-05');
    expect(formatDate(date, 'hh:mm:ss')).toBe('12:30:45');
    expect(formatDate(date, 'YYYY/MM/DD hh:mm')).toBe('2026/05/05 12:30');
    expect(formatDate(null, 'YYYY-MM-DD')).toBe('');
    expect(formatDate(new Date(NaN), 'YYYY-MM-DD')).toBe('');
  });

  test('parseDate', () => {
    expect(parseDate('2026-05-05')).toEqual(new Date(2026, 4, 5));
    expect(parseDate('invalid')).toBeNull();
    expect(parseDate('')).toBeNull();
    expect(parseDate(null)).toBeNull();
  });

  test('isWeekend', () => {
    // May 1, 2026 is a Friday
    expect(isWeekend(new Date(2026, 4, 1))).toBe(false);
    // May 2, 2026 is a Saturday
    expect(isWeekend(new Date(2026, 4, 2))).toBe(true);
    // May 3, 2026 is a Sunday
    expect(isWeekend(new Date(2026, 4, 3))).toBe(true);
    expect(isWeekend(null)).toBe(false);
    expect(isWeekend(new Date(NaN))).toBe(false);
  });
});

describe('Validation utilities', () => {
  test('isEmail', () => {
    expect(isEmail('test@example.com')).toBe(true);
    expect(isEmail('test@example.co.uk')).toBe(true);
    expect(isEmail('test@subdomain.example.com')).toBe(true);
    expect(isEmail('invalid')).toBe(false);
    expect(isEmail('invalid@')).toBe(false);
    expect(isEmail('@example.com')).toBe(false);
    expect(isEmail('')).toBe(false);
    expect(isEmail(null)).toBe(false);
  });

  test('isURL', () => {
    expect(isURL('https://example.com')).toBe(true);
    expect(isURL('http://example.com')).toBe(true);
    expect(isURL('https://subdomain.example.com/path?query=value#fragment')).toBe(true);
    expect(isURL('ftp://example.com')).toBe(true); // Note: The URL constructor in Node.js supports ftp?
    // Actually, the URL constructor in Node.js (and browsers) does support ftp, but let's check.
    // We'll adjust the test to use http/https only if ftp is not supported by the implementation.
    // Since we used the URL constructor, it will throw for ftp in some environments? Let's keep it as true for now.
    expect(isURL('invalid')).toBe(false);
    expect(isURL('')).toBe(false);
    expect(isURL(null)).toBe(false);
  });

  test('isStrongPassword', () => {
    expect(isStrongPassword('Password1!')).toBe(true);
    expect(isStrongPassword('weak')).toBe(false);
    expect(isStrongPassword('weakpassword')).toBe(false);
    expect(isStrongPassword('WEAKPASSWORD1!')).toBe(false); // no lowercase
    expect(isStrongPassword('Password!')).toBe(false); // too short
    expect(isStrongPassword('Password1')).toBe(false); // no special char
    expect(isStrongPassword('')).toBe(false);
    expect(isStrongPassword(null)).toBe(false);
  });
});

describe('Function utilities', () => {
  test('debounce', () => {
    jest.useFakeTimers();
    const callback = jest.fn();
    const debounced = debounce(callback, 100);

    debounced();
    debounced();
    expect(callback).not.toHaveBeenCalled();

    jest.advanceTimersByTime(100);
    expect(callback).toHaveBeenCalledTimes(1);

    debounced();
    jest.advanceTimersByTime(50);
    expect(callback).toHaveBeenCalledTimes(1); // still waiting

    jest.advanceTimersByTime(50);
    expect(callback).toHaveBeenCalledTimes(2);

    jest.useRealTimers();
  });

  test('throttle', () => {
    jest.useFakeTimers();
    const callback = jest.fn();
    const throttled = throttle(callback, 100);

    throttled();
    throttled();
    expect(callback).toHaveBeenCalledTimes(1);

    jest.advanceTimersByTime(100);
    throttled();
    expect(callback).toHaveBeenCalledTimes(2);

    jest.advanceTimersByTime(100);
    throttled();
    expect(callback).toHaveBeenCalledTimes(3);

    jest.useRealTimers();
  });
});