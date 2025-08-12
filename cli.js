#!/usr/bin/env node
import Tokenizer from './tokenizer.js';
import { encode } from './encoder.js';
import { decode } from './decoder.js';
import fs from 'fs';

//File to store the vocabulary
// This file will be created after the first vocab command is run
const VOCAB_FILE = './vocab.json';

// Function to load the vocabulary from the file
// If the file does not exist, it will initialize an empty vocabulary and nextId is set to 0
function loadVocab(tokenizer) {
  if (fs.existsSync(VOCAB_FILE)) {
    const vocabObj = JSON.parse(fs.readFileSync(VOCAB_FILE, 'utf-8'));
    tokenizer.vocab = vocabObj;
    tokenizer.reverseVocab = {};
    for (const [char, id] of Object.entries(vocabObj)) {
      tokenizer.reverseVocab[id] = char;
    }
    // Set nextId to max id + 1
    const maxId = Math.max(...Object.values(vocabObj));
    tokenizer.nextId = maxId + 1;
  }
}

// Function to print the help message
function printHelp() {
  console.log(`Minimum Viable Tokenizer CLI
This is a simple character-based tokenizer that can learn a vocabulary from text, encode text into token IDs, and decode token IDs back into text.

Usage:
  node cli.js vocab "text to learn vocab from"
  node cli.js encode "text to encode"
  node cli.js decode "space separated token IDs"

Commands:
  vocab   Learn and print vocabulary from the given text
  encode  Encode the given text into token IDs
  decode  Decode the given token IDs into text

Examples:
  node cli.js vocab "hello world"
  node cli.js encode "hello"
  node cli.js decode "7 4 11 11 14"

Note:
  After running \`npm link\`, you can use the \`mvt\` command globally instead of \`node cli.js\`.
`);
}

// Main function to handle command line arguments and execute the appropriate command
// It expects at least two arguments that are command and input text
// If the command is not recognized, it prints the help message and exits
async function main() {
  const args = process.argv.slice(2);
  if (args.length < 2) {
    printHelp();
    process.exit(1);
  }

  const command = args[0];
  const input = args.slice(1).join(' ');

  const tokenizer = new Tokenizer();

  if (command === 'vocab') {
    tokenizer.learnVocab(input);
    const vocab = tokenizer.getVocab();
    for (const [char, id] of Object.entries(vocab)) {
      console.log(`${char}: ${id}`);
    }
    fs.writeFileSync(VOCAB_FILE, JSON.stringify(vocab, null, 2));
    console.log(`Vocabulary saved to ${VOCAB_FILE}`);
  } else if (command === 'encode') {
    loadVocab(tokenizer);
    const tokens = encode(input, tokenizer);
    console.log(tokens.join(' '));
  } else if (command === 'decode') {
    const tokenIds = input.trim().split(/\s+/).map(x => parseInt(x, 10));
    loadVocab(tokenizer);
    const text = decode(tokenIds, tokenizer);
    console.log(text);
  } else {
    printHelp();
    process.exit(1);
  }
}

main();
