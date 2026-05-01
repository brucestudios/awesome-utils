# Awesome Utils

A collection of useful Python utility functions for everyday programming tasks.

## Features

- String manipulation utilities
- File system helpers
- Data processing tools
- Date/time utilities
- Validation functions

## Installation

```bash
pip install awesome-utils
```

## Usage

```python
from awesome_utils import strings, files, data

# String utilities
result = strings.slugify("Hello World!")

# File utilities
files.ensure_dir("/path/to/directory")

# Data processing
cleaned = data.clean_dict(my_dict)
```

## Development

```bash
# Install development dependencies
pip install -e .[dev]

# Run tests
pytest

# Build package
python -m build
```

## License

MIT