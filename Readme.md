# Minimum Viable Tokenizer

## Project Overview

This project provides a minimal character-level tokenizer implemented in Node.js. It includes a command-line interface (CLI) tool that allows you to:

- Build a character vocabulary from input text.
- Encode text into token IDs.
- Decode token IDs back into text.

The tokenizer supports special tokens such as `<PAD>`, `<UNK>`, `<BOS>`, and `<EOS>`.

## Why Character-Based Tokenization?

Character-level tokenization is chosen for its simplicity and accessibility, especially for beginners like me. Here are some reasons for preferring character-based tokenization over word based approach:

- **Simplicity:** Character tokenization is straightforward to implement and understand. There is no need for complex logic to split words, handle punctuation, or manage edge cases.
- **Smaller Vocabulary:** The number of unique characters in most texts is much smaller than the number of unique words, making the vocabulary compact and manageable.
- **Easier for Beginners:** The minimal setup and logic make it ideal for educational purposes and for those just starting to learn about tokenization.
- **No Complex Parsing:** Unlike word-based tokenization, which may require handling contractions, punctuation, or tokenization exceptions, the character-based approach sidesteps these complexities entirely.

## Why a CLI Tool?

Using a command-line interface (CLI) helped me build fast, easy to test, can work cross-platform, no UI overhead, and beginner friendly.

## Project Structure

The project is organized as follows:

```
MinimumViableTokenizer
├── cli.js             # Main CLI entry point
├── tokenizer.js       # Core tokenizer logic
├── encoder.js         # Encodes text into token IDs using the learned vocabulary
├── decoder.js         # Decodes token IDs back into text using the learned vocabulary
├── vocab.json         # Saved vocabulary (generated)
├── package.json       # Node.js project metadata
├── .gitignore         # To ignore generated vocab file
├── assets             # SS for Demo
└──  Readme.md          # Project documentation

```

> Note: Some files (like `vocab.json`) are generated during usage.

## Demo

Below is a demonstration of how to use the Minimum Viable Tokenizer CLI tool:

Run CLI Tool Globally:![Run CLI Tool Globally](https://github.com/idreamfyrei/Minimum-Viable-Tokenizer/blob/main/assets/CLI_Global.png?raw=true)
Tokenizer: Adding token to Vocab, Encoding: Generating token against characters, Decoding: Generating charaters against tokens![Tokenizer: Adding token to Vocab, Encoding: Generating token against characters, Decoding: Generating characters against tokens](https://github.com/idreamfyrei/Minimum-Viable-Tokenizer/blob/main/assets/Tokenizer,%20Encoder,%20Decoder.png?raw=true)

Or, see the example commands below:

```bash
# Build vocabulary
mvt vocab "Hello, world!"

# Encode text
mvt encode "Hello"

# Decode token IDs
mvt decode "72 101 108 108 111"
```


## Installation

1. Ensure you have [Node.js](https://nodejs.org/) installed.

2. Clone this repository:

   ```bash
   git clone https://github.com/idreamfyrei/Minimum-Viable-Tokenizer.git
   cd MinimumViableTokenizer
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Link the package globally to use the CLI tool anywhere:

   ```bash
   npm link
   ```

## CLI Usage

Once installed globally, you can use the `mvt` command (Minimum Viable Tokenizer) as follows:

To see help message
```bash
mvt
```

### Build Vocabulary

Generate a vocabulary from input text:

```bash
mvt vocab "Hello, world!"
```

This will output the vocabulary as a JSON object mapping characters and special tokens to their IDs.

### Encode Text

Encode text into token IDs:

```bash
mvt encode "Hello"
```

This outputs an array of token IDs corresponding to each character in the input text.

### Decode Tokens

Decode a sequence of token IDs back into text:

```bash
mvt decode "72 101 108 108 111"
```

Replace the numbers with actual token IDs separated by spaces. The output will be the decoded string.

## Special Tokens

| Token | Description            |
|-------|------------------------|
| `<PAD>` | Padding token           |
| `<UNK>` | Unknown token           |
| `<BOS>` | Beginning of sequence   |
| `<EOS>` | End of sequence         |


These tokens are always included in the vocabulary with fixed IDs.

Special tokens serve important roles in tokenization:
- `<UNK>` is used for any character not present in the learned vocabulary, ensuring the tokenizer can handle unknown or out-of-vocabulary characters gracefully.
- `<BOS>` and `<EOS>` mark the boundaries of sequences, which is helpful for tasks where knowing the start and end of a sequence is necessary (such as language modeling or sequence-to-sequence tasks).
- `<PAD>` enables padding of sequences to a consistent length, which is useful for batching inputs together in machine learning workflows.
By including these tokens, the tokenizer can robustly process any input text, maintain clear sequence structure, and support efficient training and inference.

## Development Usage

If you prefer not to link globally, you can run the CLI tool directly using Node.js:

To see help message
```bash
node cli.js
```

CLI Commands:
```bash
node cli.js vocab "Sample text"
node cli.js encode "Sample text"
node cli.js decode "token_ids_here"
```

Replace `"token_ids_here"` with space-separated token IDs.

---