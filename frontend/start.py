import subprocess
import os
import sys

def main():
    # Get current directory (frontend)
    cwd = os.getcwd()
    
    # Check if we are in frontend directory
    if not os.path.exists(os.path.join(cwd, "package.json")):
        print("Error: Please run this script from the 'frontend' directory.")
        return

    # Path to vite binary
    vite_path = os.path.join(cwd, "node_modules", "vite", "bin", "vite.js")
    
    if not os.path.exists(vite_path):
        print(f"Error: Vite not found at {vite_path}")
        print("Please run 'npm install' first.")
        return

    print(f"Starting Frontend Server...")
    print(f"Working Directory: {cwd}")
    
    # Use node directly to execute vite, bypassing shell interpretation of '&'
    # shell=False is crucial here
    try:
        subprocess.run(["node", vite_path], cwd=cwd, shell=False)
    except KeyboardInterrupt:
        print("\nStopped.")
    except Exception as e:
        print(f"Error starting server: {e}")

if __name__ == "__main__":
    main()
