// Iterates through each character in the input text
// If character exists in vocab, push its id, otherwise push <UNK> id
// Returns an array of numeric token IDs
export function encode(text, tokenizer) {
  const vocab = tokenizer.getVocab();
  const unkId = vocab['<UNK>'];
  const tokens = [];
  for (const char of text) {
    if (vocab.hasOwnProperty(char)) {
      tokens.push(vocab[char]);
    } else {
      tokens.push(unkId);
    }
  }
  return tokens;
}
