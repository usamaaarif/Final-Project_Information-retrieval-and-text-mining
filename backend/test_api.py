import requests
import json

BASE_URL = "http://localhost:8000/api"

def test_search(method):
    print(f"\nTesting search with method: {method}")
    try:
        response = requests.post(f"{BASE_URL}/search", json={
            "query": "cricket",
            "method": method,
            "top_k": 3
        })
        if response.status_code == 200:
            results = response.json()['results']
            print(f"Success! Found {len(results)} results.")
            for res in results:
                print(f" - [{res['score_label']}: {res['score']:.4f}] {res['heading']}")
        else:
            print(f"Failed: {response.status_code} - {response.text}")
    except Exception as e:
        print(f"Error: {e}")

def main():
    print("Checking API status...")
    try:
        r = requests.get("http://localhost:8000/")
        print(f"Root endpoint: {r.status_code}")
    except Exception as e:
        print(f"Could not connect to API: {e}")
        return

    methods = ["bm25", "tfidf", "word2vec", "faiss", "boolean"]
    for m in methods:
        test_search(m)

if __name__ == "__main__":
    main()
