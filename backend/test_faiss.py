try:
    import faiss
    print("FAISS imported successfully")
except ImportError as e:
    print(f"Error importing FAISS: {e}")
except Exception as e:
    print(f"Other error: {e}")
