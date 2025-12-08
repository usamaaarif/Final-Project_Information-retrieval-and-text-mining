import re
import nltk
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer, WordNetLemmatizer
from nltk.tokenize import word_tokenize

# Download necessary NLTK data
try:
    nltk.data.find('tokenizers/punkt')
    nltk.data.find('corpora/stopwords')
    nltk.data.find('corpora/wordnet')
except LookupError:
    nltk.download('punkt', quiet=True)
    nltk.download('punkt_tab', quiet=True)
    nltk.download('stopwords', quiet=True)
    nltk.download('wordnet', quiet=True)

class Preprocessor:
    def __init__(self):
        self.stemmer = PorterStemmer()
        self.lemmatizer = WordNetLemmatizer()
        self.stop_words = set(stopwords.words('english'))

    def basic_clean(self, text):
        """Basic cleaning: lowercase and remove special chars"""
        text = str(text).lower()
        text = re.sub(r'[^a-z\s]', '', text)
        return text

    def tokenize(self, text):
        """Tokenize text"""
        return word_tokenize(text)

    def remove_stopwords(self, tokens):
        """Remove stop words"""
        return [t for t in tokens if t not in self.stop_words]

    def stem(self, tokens):
        """Apply stemming"""
        return [self.stemmer.stem(t) for t in tokens]

    def lemmatize(self, tokens):
        """Apply lemmatization"""
        return [self.lemmatizer.lemmatize(t) for t in tokens]

    def process(self, text, method='stem'):
        """Complete processing pipeline"""
        text = self.basic_clean(text)
        tokens = self.tokenize(text)
        tokens = self.remove_stopwords(tokens)
        
        if method == 'stem':
            tokens = self.stem(tokens)
        elif method == 'lemma':
            tokens = self.lemmatize(tokens)
            
        return tokens

# Singleton instance
preprocessor = Preprocessor()
