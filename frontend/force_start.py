import os
import subprocess
import sys
import time
import ctypes
import shutil

def get_free_drives():
    drives = []
    bitmask = ctypes.windll.kernel32.GetLogicalDrives()
    for letter in range(65, 91):
        if not (bitmask & (1 << (letter - 65))):
            drives.append(chr(letter) + ":")
    return drives[::-1] # Start from Z

def main():
    cwd = os.getcwd()
    print(f"Current directory: {cwd}")
    
    # Find free drive
    drives = get_free_drives()
    if not drives:
        print("No free drive letters found!")
        return

    drive = drives[0]
    print(f"Attempting to mount to {drive}...")
    
    try:
        # Mount
        subprocess.check_call(f'subst {drive} "{cwd}"', shell=True)
        print(f"Mounted successfully. Switching to {drive}...")
        
        # Check if we need a clean install
        flag_file = os.path.join(drive, ".clean_install_done")
        if not os.path.exists(flag_file):
            print("Performing ONE-TIME clean install to fix path issues...")
            print("Deleting corrupted node_modules (this happens only once)...")
            
            # Remove node_modules and package-lock.json
            nm_path = os.path.join(drive, "node_modules")
            pl_path = os.path.join(drive, "package-lock.json")
            
            if os.path.exists(nm_path):
                # Use shell command for speed and to avoid permission issues
                subprocess.run(f'rmdir /s /q "{nm_path}"', shell=True)
            if os.path.exists(pl_path):
                os.remove(pl_path)
                
            print("Installing dependencies in clean environment...")
            subprocess.run(f'{drive} && npm install', shell=True, check=True)
            
            # Create flag file
            with open(flag_file, 'w') as f:
                f.write("done")
        else:
            print("Clean install already done. Skipping.")
        
        # Install missing dependencies that were not in package.json
        print("Ensuring runtime dependencies are installed...")
        subprocess.run(f'{drive} && npm install lucide-react axios clsx tailwind-merge framer-motion', shell=True)

        # Clean Vite cache which might have bad paths
        vite_cache = os.path.join(drive, "node_modules", ".vite")
        if os.path.exists(vite_cache):
            print("Cleaning Vite cache...")
            shutil.rmtree(vite_cache, ignore_errors=True)

        # Run vite directly using node to avoid npm overhead and loops
        # We use the path relative to the drive root
        vite_bin = os.path.join(drive, "node_modules", "vite", "bin", "vite.js")
        cmd = f'{drive} && node "{vite_bin}" --force'
        
        print(f"Running: {cmd}")
        subprocess.run(cmd, shell=True)
        
    except Exception as e:
        print(f"Error: {e}")
    finally:
        print(f"\nUnmounting {drive}...")
        try:
            subprocess.check_call(f'subst {drive} /d', shell=True)
        except:
            pass

if __name__ == "__main__":
    main()
