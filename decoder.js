// takes an array of token IDs and a tokenizer
// Maps each id to the corresponding character using reverseVocab. If id doesn’t exist, substitute '<UNK>'

export function decode(tokens, tokenizer) {
  const reverseVocab = tokenizer.getReverseVocab();
  const unkId = tokenizer.getVocab()['<UNK>'];
  return tokens.map(id => reverseVocab[id] || '<UNK>').join('');
}
