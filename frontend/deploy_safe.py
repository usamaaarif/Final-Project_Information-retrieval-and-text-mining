import os
import shutil
import subprocess
import sys

def main():
    # Source directory (current frontend dir)
    source_dir = os.getcwd()
    
    # Target directory: User's home folder + IR_Project_Frontend_Safe
    home_dir = os.path.expanduser("~")
    target_dir = os.path.join(home_dir, "IR_Project_Frontend_Safe")
    
    print(f"Source: {source_dir}")
    print(f"Target: {target_dir}")
    
    # 1. Create target directory
    if os.path.exists(target_dir):
        print("Cleaning previous safe deployment...")
        try:
            shutil.rmtree(target_dir)
        except Exception as e:
            print(f"Warning: Could not delete existing target: {e}")
            # Try to continue anyway, or maybe just overwrite files
            
    try:
        print("Copying frontend files...")
        shutil.copytree(source_dir, target_dir, ignore=shutil.ignore_patterns('node_modules', 'dist', '.git'))
        print("Copy complete.")
    except Exception as e:
        print(f"Error copying files: {e}")
        return

    # 2. Install dependencies in new location
    print("Installing dependencies in safe location...")
    subprocess.run("npm install", cwd=target_dir, shell=True, check=True)
    
    # 3. Run server
    print("\nStarting Frontend Server from safe path...")
    print(f"You can access the app at http://localhost:5173")
    try:
        subprocess.run("npm run dev", cwd=target_dir, shell=True)
    except KeyboardInterrupt:
        print("\nStopped.")

if __name__ == "__main__":
    main()
