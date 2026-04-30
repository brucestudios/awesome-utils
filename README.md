# Awesome Utils

A collection of useful utility functions and tools for everyday development tasks.

## Description

This repository provides a set of lightweight, well-tested utility functions that cover common programming needs across multiple languages. Currently includes utilities for:

- String manipulation
- Array/object operations
- Date and time handling
- Validation helpers
- Mathematical functions
- File system operations (Node.js)

## Features

- **Zero dependencies**: Pure utility functions with no external dependencies
- **TypeScript support**: Written in TypeScript with full type definitions
- **Well tested**: Comprehensive test suite with >90% coverage
- **Tree-shakable**: ES modules format for efficient bundling
- **Cross-platform**: Works in Node.js and modern browsers
- **Documented**: Clear API documentation with examples

## Installation

```bash
npm install @brucestudios/awesome-utils
```

## Usage

### TypeScript/JavaScript

```typescript
import { 
  capitalize, 
  chunkArray, 
  debounce, 
  formatDate, 
  isValidEmail,
  deepMerge
} from '@brucestudios/awesome-utils';

// String manipulation
capitalize('hello world'); // 'Hello world'

// Array operations
chunkArray([1,2,3,4,5], 2); // [[1,2], [3,4], [5]]

// Debounce function
const debouncedLog = debounce(console.log, 300);
debouncedLog('test'); // Will only log after 300ms of no calls

// Date formatting
formatDate(new Date(), 'yyyy-MM-dd'); // '2026-04-30'

// Validation
isValidEmail('test@example.com'); // true

// Object merging
deepMerge({ a: 1 }, { b: 2 }); // { a: 1, b: 2 }
```

## API Reference

### String Utilities
- `capitalize(str: string): string` - Capitalizes first letter
- `camelCase(str: string): string` - Converts to camelCase
- `snakeCase(str: string): string` - Converts to snake_case
- `truncate(str: string, length: number, suffix?: string): string` - Truncates string

### Array Utilities
- `chunkArray<T>(array: T[], size: number): T[][]` - Splits array into chunks
- `removeDuplicates<T>(array: T[]): T[]` - Removes duplicate values
- `shuffle<T>(array: T[]): T[]` - Randomly shuffles array
- `groupBy<T>(array: T[], key: keyof T | ((item: T) => any)): Record<string, T[]>` - Groups array items

### Object Utilities
- `deepMerge<T extends object>(target: T, source: Partial<T>): T` - Deep merges objects
- `pick<T extends object>(obj: T, keys: (keyof T)[]): Pick<T, typeof keys[number]>` - Picks specific properties
- `omit<T extends object>(obj: T, keys: (keyof T)[]): Omit<T, typeof keys[number]>` - Omits specific properties
- `hasNestedProp<T extends object>(obj: T, path: string): boolean` - Checks if nested property exists

### Date Utilities
- `formatDate(date: Date, format: string): string` - Formats date according to pattern
- `parseDate(dateString: string, format?: string): Date` - Parses date string
- `isWeekend(date: Date): boolean` - Checks if date is weekend
- `addDays(date: Date, days: number): Date` - Adds days to date

### Validation Utilities
- `isValidEmail(email: string): boolean` - Validates email format
- `isValidUrl(url: string): boolean` - Validates URL format
- `isStrongPassword(password: string): boolean` - Checks password strength
- `isAlpha(str: string): boolean` - Checks if string contains only letters
- `isNumeric(str: string): boolean` - Checks if string contains only numbers

### Math Utilities
- `clamp(num: number, min: number, max: number): number` - Clamps number between min and max
- ` lerp(start: number, end: number, t: number): number` - Linear interpolation
- `randomInRange(min: number, max: number): number` - Random number in range
- `degToRad(degrees: number): number` - Converts degrees to radians
- `radToDeg(radians: number): number` - Converts radians to degrees

### File System Utilities (Node.js)
- `readFileAsync(path: string, encoding?: BufferEncoding): Promise<string>` - Async file read
- `writeFileAsync(path: string, data: string | NodeJS.ArrayBufferView, options?: Object): Promise<void>` - Async file write
- `ensureDirAsync(path: string): Promise<void>` - Ensures directory exists
- `listFilesAsync(dirPath: string, options?: { recursive?: boolean }): Promise<string[]>` - Lists files in directory

## Development

### Prerequisites
- Node.js >= 18
- npm or yarn

### Setup
```bash
npm install
```

### Build
```bash
npm run build
```

### Test
```bash
npm test
```

### Lint
```bash
npm run lint
```

### Watch
```bash
npm run dev
```

## License

MIT © 2026 Bruce Studios

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request