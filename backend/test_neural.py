import requests

BASE_URL = "http://localhost:8000/api"

def test_neural():
    print("Testing Neural Methods...")
    methods = ["word2vec", "faiss"]
    
    for method in methods:
        print(f"\n--- Method: {method} ---")
        try:
            response = requests.post(f"{BASE_URL}/search", json={
                "query": "cricket",
                "method": method,
                "top_k": 3
            })
            if response.status_code == 200:
                results = response.json()['results']
                print(f"Success! Found {len(results)} results.")
                if results:
                    print(f"Top result: {results[0]['heading']}")
                    print(f"Score: {results[0]['score']}")
                else:
                    print("No results found (unexpected for 'cricket').")
            else:
                print(f"Failed: {response.status_code} - {response.text}")
        except Exception as e:
            print(f"Error: {e}")

if __name__ == "__main__":
    test_neural()
