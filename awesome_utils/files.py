"""
File system utility functions.
"""

import os
import shutil
from pathlib import Path
from typing import Union, List

def ensure_dir(path: Union[str, Path]) -> Path:
    """
    Ensure a directory exists, creating it if necessary.
    
    Args:
        path: The directory path.
        
    Returns:
        The path as a Path object.
    """
    path_obj = Path(path)
    path_obj.mkdir(parents=True, exist_ok=True)
    return path_obj

def list_files(
    directory: Union[str, Path], 
    pattern: str = "*", 
    recursive: bool = False
) -> List[Path]:
    """
    List files in a directory matching a pattern.
    
    Args:
        directory: The directory to search.
        pattern: Glob pattern for matching files.
        recursive: Whether to search recursively.
        
    Returns:
        A list of matching file paths.
    """
    dir_path = Path(directory)
    if recursive:
        return list(dir_path.rglob(pattern))
    else:
        return list(dir_path.glob(pattern))

def copy_file(
    src: Union[str, Path], 
    dst: Union[str, Path], 
    overwrite: bool = False
) -> Path:
    """
    Copy a file to a destination.
    
    Args:
        src: Source file path.
        dst: Destination file path.
        overwrite: Whether to overwrite if destination exists.
        
    Returns:
        The destination path as a Path object.
        
    Raises:
        FileExistsError: If destination exists and overwrite is False.
    """
    src_path = Path(src)
    dst_path = Path(dst)
    
    if dst_path.exists() and not overwrite:
        raise FileExistsError(f"Destination {dst} exists and overwrite=False")
    
    # Ensure parent directory exists
    ensure_dir(dst_path.parent)
    
    shutil.copy2(src_path, dst_path)
    return dst_path

def remove_file(path: Union[str, Path]) -> None:
    """
    Remove a file, silently doing nothing if it doesn't exist.
    
    Args:
        path: The file path to remove.
    """
    path_obj = Path(path)
    if path_obj.is_file():
        path_obj.unlink()
    elif path_obj.is_dir():
        shutil.rmtree(path_obj)