# Awesome Utils

A collection of useful utility functions and tools for everyday development tasks.

## Features

- String manipulation utilities
- Array/object helpers
- Date/time formatting
- Validation functions
- File system utilities
- HTTP request helpers

## Installation

```bash
npm install awesome-utils
```

## Usage

```javascript
const { capitalize, formatDate, debounce } = require('awesome-utils');

// String utilities
capitalize('hello world'); // 'Hello World'

// Date utilities
formatDate(new Date(), 'YYYY-MM-DD'); // '2026-05-05'

// Function utilities
const throttledFn = debounce(() => console.log('Called'), 300);
```

## API Documentation

### String Utilities

#### `capitalize(str)`
Capitalizes the first letter of each word in a string.

#### `trim(str)`
Removes whitespace from both ends of a string.

#### `camelCase(str)`
Converts a string to camelCase.

### Array Utilities

#### `chunk(array, size)`
Splits an array into chunks of the specified size.

#### `flatten(array)`
Flattens a nested array.

#### `unique(array)`
Returns a new array with duplicate values removed.

### Object Utilities

#### `pick(obj, keys)`
Creates an object with the specified properties picked from the source object.

#### `omit(obj, keys)`
Creates an object excluding the specified properties.

#### `merge(...objects)`
Merges multiple objects into a single object.

### Date Utilities

#### `formatDate(date, format)`
Formats a date according to the specified format string.

#### `parseDate(dateString)`
Parses a date string into a Date object.

#### `isWeekend(date)`
Returns true if the date falls on a weekend.

### Validation Utilities

#### `isEmail(str)`
Validates if a string is a valid email address.

#### `isURL(str)`
Validates if a string is a valid URL.

#### `isStrongPassword(str)`
Validates if a string meets strong password criteria.

### File System Utilities

#### `readFile(path)`
Reads a file asynchronously and returns its contents.

#### `writeFile(path, data)`
Writes data to a file asynchronously.

#### `exists(path)`
Checks if a file or directory exists.

### HTTP Utilities

#### `get(url, options)`
Makes an HTTP GET request.

#### `post(url, data, options)`
Makes an HTTP POST request.

#### `put(url, data, options)`
Makes an HTTP PUT request.

## Development

### Prerequisites

- Node.js >= 14
- npm >= 6

### Setup

```bash
git clone https://github.com/yourusername/awesome-utils.git
cd awesome-utils
npm install
```

### Running Tests

```bash
npm test
```

### Building

```bash
npm run build
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Inspired by lodash and other utility libraries
- Thanks to all contributors who have helped shape this project