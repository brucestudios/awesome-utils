"""
String utility functions.
"""

def slugify(text: str) -> str:
    """
    Convert a string to a slug (lowercase, hyphen-separated).
    
    Args:
        text: The input string.
        
    Returns:
        A slugified string.
    """
    import re
    # Convert to lowercase
    text = text.lower()
    # Replace non-alphanumeric characters (except spaces) with hyphens
    text = re.sub(r'[^a-z0-9\s]', '-', text)
    # Replace spaces and multiple hyphens with a single hyphen
    text = re.sub(r'[\s-]+', '-', text)
    # Remove leading/trailing hyphens
    return text.strip('-')

def camel_case(text: str) -> str:
    """
    Convert a string to camelCase.
    
    Args:
        text: The input string.
        
    Returns:
        A camelCase string.
    """
    import re
    # Remove non-alphanumeric characters and split by spaces
    words = re.sub(r'[^a-zA-Z0-9\s]', '', text).split()
    if not words:
        return ''
    # First word lowercase, rest capitalized
    return words[0].lower() + ''.join(word.capitalize() for word in words[1:])

def snake_case(text: str) -> str:
    """
    Convert a string to snake_case.
    
    Args:
        text: The input string.
        
    Returns:
        A snake_case string.
    """
    import re
    # Replace non-alphanumeric characters with underscores
    text = re.sub(r'[^a-zA-Z0-9]', '_', text)
    # Convert to lowercase
    text = text.lower()
    # Replace multiple underscores with a single one
    text = re.sub(r'_+', '_', text)
    # Remove leading/trailing underscores
    return text.strip('_')