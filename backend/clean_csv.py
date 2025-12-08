import pandas as pd
import os

data_path = "data/Articles.csv"

if os.path.exists(data_path):
    try:
        # Read the file
        df = pd.read_csv(data_path, encoding="latin1")
        print(f"Original count: {len(df)}")
        
        # Check the last row
        last_row = df.iloc[-1]
        print("Last row content sample:", str(last_row['Article'])[:50])
        
        # If it looks like the error we saw
        if "IndexError" in str(last_row['Article']):
            print("Found corrupted row. Removing...")
            df = df.iloc[:-1]
            df.to_csv(data_path, index=False, encoding="latin1")
            print(f"New count: {len(df)}")
        else:
            print("Last row looks fine (or different corruption). No change.")
            
    except Exception as e:
        print(f"Error processing CSV: {e}")
else:
    print("File not found.")
