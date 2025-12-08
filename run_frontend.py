import subprocess
import os
import sys

def run_frontend():
    # Get absolute path to frontend directory
    frontend_dir = os.path.abspath("frontend")
    
    # Path to vite executable
    vite_path = os.path.join(frontend_dir, "node_modules", ".bin", "vite.cmd")
    
    if not os.path.exists(vite_path):
        print(f"Vite not found at {vite_path}")
        # Try finding it in bin directly
        vite_path = os.path.join(frontend_dir, "node_modules", "vite", "bin", "vite.js")
        if not os.path.exists(vite_path):
            print("Could not find vite.")
            return

        # Run with node
        cmd = ["node", vite_path]
    else:
        cmd = [vite_path]

    print(f"Starting Frontend from {frontend_dir}...")
    try:
        subprocess.run(cmd, cwd=frontend_dir, shell=False)
    except KeyboardInterrupt:
        print("\nStopping frontend...")

if __name__ == "__main__":
    run_frontend()
