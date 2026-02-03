# YouTube Transcript Cleaner

This project processes YouTube video transcripts by removing timestamp information and generating clean text output.

## Overview

The `clean_text_3.py` script takes a YouTube transcript file (with timestamps) as input and produces a cleaned version with only the text content, removing all timestamps including seconds, minutes, and milliseconds.

## Files

- `clean_text_3.py` - Main script that processes the transcript
- `input.txt` - Input file containing the YouTube transcript with timestamps
- `output.txt` - Generated file with cleaned text (timestamps removed)

## How it works

1. The script reads the `input.txt` file containing the YouTube transcript
2. Uses regular expressions to identify and remove timestamp patterns like:
   - `H:MM:SS` (hours:minutes:seconds)
   - `H:MM` (hours:minutes)
   - `:SS` (seconds only)
3. Cleans up extra spaces and formatting
4. Writes the clean text to `output.txt`

## Usage

1. Place your YouTube transcript in the `input.txt` file
2. Run the script:
   ```bash
   python clean_text_3.py
   ```
3. The cleaned transcript will be available in `output.txt`

## Example

**Input (input.txt):**
```
0:15 Welcome to this tutorial
0:32 Today we'll learn about programming
1:05 Let's start with the basics
```

**Output (output.txt):**
```
Welcome to this tutorial Today we'll learn about programming Let's start with the basics
```

## Requirements

- Python 3.x
- No additional dependencies required (uses built-in `re` and `os` modules)

## Notes

- The script automatically handles various timestamp formats
- Preserves the original text content while removing time markers
- Creates clean, continuous text suitable for further processing
