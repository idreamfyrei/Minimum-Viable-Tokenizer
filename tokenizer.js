class Tokenizer {
  constructor() {
    this.specialTokens = ['<PAD>', '<UNK>', '<BOS>', '<EOS>'];
    this.vocab = {};
    this.reverseVocab = {};
    this._initVocab();
  }

 // Initializes the vocabulary with special tokens set from 0-3
  _initVocab() {
    this.vocab = {};
    this.reverseVocab = {};
    this.specialTokens.forEach((token, idx) => {
      this.vocab[token] = idx;
      this.reverseVocab[idx] = token;
    });
    this.nextId = this.specialTokens.length;
  }

  // Tokenizes the input text into an array of tokens
  learnVocab(text) {
    for (const char of text) {
      if (!(char in this.vocab)) {
        this.vocab[char] = this.nextId;
        this.reverseVocab[this.nextId] = char;
        this.nextId++;
      }
    }
  }

  // token→id mapping
  getVocab() {
    return this.vocab;
  }

 // id→token mapping
  getReverseVocab() {
    return this.reverseVocab;
  }
}

export default Tokenizer;
