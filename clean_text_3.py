import re
import os

def clean_timestamps_in_file(input_filename="input.txt", output_filename="output.txt"):
    """
    Reads text from input_filename, removes time expressions, and writes the cleaned text to output_filename.

    Args:
        input_filename (str): The name of the input text file.
        output_filename (str): The name of the output text file.
    """
    try:
        current_directory = os.path.dirname(os.path.abspath(__file__))
        input_filepath = os.path.join(current_directory, input_filename)
        output_filepath = os.path.join(current_directory, output_filename)

        with open(input_filepath, 'r', encoding='utf-8') as infile:
            content = infile.read()

        # Updated Regular expression for more robust timestamp removal:
        # This regex will now specifically target:
        # 1. H:MM:SS or H:MM at the beginning of a line.
        # 2. H:MM:SS or H:MM preceded by a non-word character (like a space or newline).
        # 3. Handle cases like ":XX" at the beginning or preceded by non-word characters.
        # It also explicitly matches the space *after* the timestamp if present.
        time_regex = r"(?:^|\W)(\d{1,2}:\d{2}(?::\d{2})?|\:\d{1,2})\s*"

        # Replace all occurrences of the time expression with an empty string
        # We use a lambda function here to handle the leading context (like newline or space)
        # and ensure we don't introduce extra spaces or remove needed ones.
        cleaned_content = re.sub(time_regex, lambda match: match.group(0)[0] if match.group(0)[0].isspace() or match.group(0)[0] == '\n' else '', content)

        # Clean up any potential double spaces or leading/trailing spaces resulting from removal
        cleaned_content = re.sub(r"\s+", " ", cleaned_content).strip()

        with open(output_filepath, 'w', encoding='utf-8') as outfile:
            outfile.write(cleaned_content)

        print(f"Successfully processed '{input_filename}'.")
        print(f"Cleaned text written to '{output_filename}'.")

    except FileNotFoundError:
        print(f"Error: Make sure '{input_filename}' exists in the same directory as the script.")
    except Exception as e:
        print(f"An error occurred: {e}")

# --- Call the function to start the process ---
clean_timestamps_in_file("input.txt", "output.txt")
