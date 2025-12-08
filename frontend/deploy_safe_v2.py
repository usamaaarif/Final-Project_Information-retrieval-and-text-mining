import os
import shutil
import subprocess
import time
import sys

def main():
    # Source directory (current frontend dir)
    source_dir = os.getcwd()
    
    # Target directory: Unique path to avoid locks
    home_dir = os.path.expanduser("~")
    timestamp = int(time.time())
    target_dir = os.path.join(home_dir, f"IR_Frontend_{timestamp}")
    
    print(f"Source: {source_dir}")
    print(f"Target: {target_dir}")
    
    try:
        print("Copying frontend files...")
        # Ignore node_modules to ensure a clean install
        shutil.copytree(source_dir, target_dir, ignore=shutil.ignore_patterns('node_modules', 'dist', '.git'))
        print("Copy complete.")
    except Exception as e:
        print(f"Error copying files: {e}")
        return

    # Install dependencies in new location
    print("Installing dependencies in safe location...")
    print("This may take 1-2 minutes...")
    try:
        subprocess.run("npm install", cwd=target_dir, shell=True, check=True)
    except subprocess.CalledProcessError:
        print("Error installing dependencies.")
        return
    
    # Run server
    print("\nStarting Frontend Server from safe path...")
    print(f"You can access the app at http://localhost:5173")
    print("(Press Ctrl+C to stop)")
    try:
        subprocess.run("npm run dev", cwd=target_dir, shell=True)
    except KeyboardInterrupt:
        print("\nStopped.")

if __name__ == "__main__":
    main()
