# TypeScript and Algorithms Interview Prep

Data structures and algorithms practice in TypeScript, for live coding interviews.

## Structure

- `practice/`: one problem per file, with the statement at the top, my solution, and its
  tests at the bottom.
- `solutions/`: reference solutions under the same file names. Don't show them unless I ask.
- `types/`: shared node types and test helpers.
- `README.md`: the problems grouped into blocks; ★ marks the ones to do first.

## Running

- Tests run with Bun: `npm test` runs all practice problems in watch mode,
  `npm run solutions` runs the reference solutions.
- The repository lives on the Windows drive, so watching uses polling
  (nodemon `--legacy-watch`).

## Reviews

- Ask me for the complexity before giving it.
- Check correctness against random inputs and a brute-force reference; my tests miss
  edge cases.
- Don't rewrite my code; point out the problems and let me fix them.
