import os

def generate_project_overview(project_root_dir, output_filename="project_overview.txt", include_file_content=False, exclude_dirs=None):
    """
    Generates an overview of a Django project, listing files and folders,
    and optionally including file content, into a text file.

    Args:
        project_root_dir (str): The absolute path to the root directory of your Django project.
        output_filename (str): The name of the output text file.
        include_file_content (bool): If True, the content of each file will be added to the output.
        exclude_dirs (list): A list of directory names to exclude (e.g., ['__pycache__', '.git', 'venv']).
    """
    if exclude_dirs is None:
        exclude_dirs = ['__pycache__', '.git', 'venv', 'node_modules', 'media', 'static', 'staticfiles']

    # Ensure the project_root_dir is an absolute path for consistent output,
    # especially when using '.'
    project_root_dir_abs = os.path.abspath(project_root_dir)


    with open(output_filename, 'w', encoding='utf-8') as f_out:
        f_out.write(f"Django Project Overview for: {project_root_dir_abs}\n")
        f_out.write("=" * (len(project_root_dir_abs) + 26) + "\n\n")

        for root, dirs, files in os.walk(project_root_dir_abs):
            # Modify dirs in-place to exclude unwanted directories
            dirs[:] = [d for d in dirs if d not in exclude_dirs]

            # Calculate level relative to the absolute project root
            # Handle the case where root is the project_root_dir_abs itself (level 0)
            relative_path = os.path.relpath(root, project_root_dir_abs)
            if relative_path == ".":
                level = 0
            else:
                level = relative_path.count(os.sep) + 1 # +1 because os.path.relpath might strip leading dir


            indent = '    ' * level
            f_out.write(f"{indent}{os.path.basename(root)}/\n")

            for file in files:
                filepath = os.path.join(root, file)
                f_out.write(f"{indent}    {file}\n")

                if include_file_content:
                    try:
                        with open(filepath, 'r', encoding='utf-8') as f_in:
                            f_out.write(f"{indent}        --- FILE CONTENT START ---\n")
                            for line in f_in:
                                f_out.write(f"{indent}        {line.rstrip()}\n")
                            f_out.write(f"{indent}        --- FILE CONTENT END ---\n\n")
                    except Exception as e:
                        f_out.write(f"{indent}        --- Could not read file content: {e} ---\n\n")

    print(f"Project overview saved to {output_filename}")

if __name__ == "__main__":
    # --- CONFIGURATION ---
    # Set this to '.' if the script is in the project root.
    # Otherwise, provide the absolute path to your Django project's root directory.
    DJANGO_PROJECT_ROOT = "."

    # Set to True if you want to include the actual content of each file.
    # Be aware this can create a very large file!
    INCLUDE_FILE_CONTENT = True

    # List of directories to exclude from the overview.
    # Add or remove directories as needed.
    EXCLUDE_DIRS = [
        '__pycache__',
        '.git',
        'venv',           # Virtual environment
        'node_modules',   # If you use frontend tools
        'media',          # User uploaded media files
        'static',         # Collected static files (often a copy of app static)
        'staticfiles',    # Another common name for collected static files
        'migrations',     # Database migrations
        '.idea',          # PyCharm project files
        '.vscode',        # VS Code project files
        "django_project_debug_overview.txt" # Exclude the output file itself
    ]
    # ---------------------

    # No need for the error check if '.' is a valid and intended input.
    # Just run the function directly.
    generate_project_overview(
        DJANGO_PROJECT_ROOT,
        output_filename="django_project_debug_overview.txt",
        include_file_content=INCLUDE_FILE_CONTENT,
        exclude_dirs=EXCLUDE_DIRS
    )