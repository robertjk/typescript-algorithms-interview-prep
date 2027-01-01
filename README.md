# TypeScript and Algorithms Interview Prep

## Running

Each problem lives in its own file in `practice/`, with its tests next to it in `<no>-name.test.ts`.
`solutions/` has reference solutions under the same file names.

```bash
# Watch mode
bun run test              # practice problems, in watch mode
bun run test:single practice/08   # only problem 8, in watch mode
bun run solutions         # the reference solutions, in watch mode

# Single run
bun test practice         # one run, practice only (plain `bun test` runs both folders)
bun test practice/08      # only problem 8
bun test -t "mapLimit"    # only tests whose name matches
```

Practice stubs throw `TODO`, so their tests fail until you implement them.

The watch scripts run `nodemon --legacy-watch` (under Bun, no Node needed). Bun's native `--watch` misses
edits when the shell is WSL on `/mnt/c` (file events don't cross over), so `--legacy-watch` makes
nodemon poll. Don't switch the scripts back to `bun test --watch` or drop nodemon.

★ = do these first.

## Block A: get your fingers back

- 01 ★ group-by
- 02 ★ top-five-averages
- 03 ★ first-unique-index
- 04 compress
- 05 ★ max-profit

## Block B: the core patterns

- 06 ★ longest-unique
- 07 ★ merge-intervals
- 08 ★ search-range
- 09 reverse-list
- 10 ★ level-order
- 11 ★ count-islands
- 12 ★ lru-cache

## Block C: harder

- 13 ★ top-k
- 14 ★ coin-change
- 15 job-order
- 16 trap-water
- 17 ★ map-limit
