# Awesome Utils

A collection of useful Python utility functions for common programming tasks.

## Features

- String manipulation utilities
- Data validation helpers
- File and directory operations
- Date and time utilities
- Collection helpers

## Installation

```bash
pip install awesome-utils
```

## Usage

```python
from awesome_utils import strings, files, validators, dates, collections

# String utilities
result = strings.capitalize_words("hello world")
# Result: "Hello World"

# File utilities
files.ensure_dir("path/to/directory")

# Validation
is_valid = validators.is_email("test@example.com")

# Date utilities
next_week = dates.add_days(dates.today(), 7)

# Collection utilities
unique_items = collections.unique([1, 2, 2, 3, 3, 3])
```

## API Reference

### strings
- `capitalize_words(text)`: Capitalize first letter of each word
- `snake_to_camel(text)`: Convert snake_case to camelCase
- `camel_to_snake(text)`: Convert camelCase to snake_case
- `truncate(text, length)`: Truncate text to specified length
- `slugify(text)`: Convert text to URL-friendly slug

### files
- `ensure_dir(path)`: Create directory if it doesn't exist
- `copy_file(src, dst)`: Copy file from source to destination
- `move_file(src, dst)`: Move file from source to destination
- `get_file_size(path)`: Get file size in bytes
- `list_files(directory, extension=None)`: List files in directory

### validators
- `is_email(email)`: Validate email format
- `is_url(url)`: Validate URL format
- `is_phone(phone)`: Validate phone number format
- `is_strong_password(password)`: Check password strength
- `is_alpha(text)`: Check if text contains only letters

### dates
- `today()`: Get current date
- `now()`: Get current datetime
- `add_days(date, days)`: Add days to date
- `add_hours(datetime, hours)`: Add hours to datetime
- `days_between(start, end)`: Calculate days between two dates
- `is_weekday(date)`: Check if date is a weekday

### collections
- `unique(items)`: Return unique items preserving order
- `flatten(nested_list)`: Flatten nested list
- `chunk(items, size)`: Split list into chunks
- `filter_dict(data, keys)`: Filter dictionary by keys
- `merge_dicts(*dicts)`: Merge multiple dictionaries

## Development

To install in development mode:

```bash
pip install -e .
```

To run tests:

```bash
pytest
```

## License

MIT