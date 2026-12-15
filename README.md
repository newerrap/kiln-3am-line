# kiln-entry

A tiny 3AM trading bot status generator.

## What it does

`main.ts` produces one funny status line (under 140 characters) about a
sleep-deprived trading bot, writes it to `/output/line.txt` (creating the
directory recursively if needed), and prints the line to stdout.

## Run

Requires Node.js 18+ (uses `node:fs` and `node:path`).

```bash
node main.ts
# or via tsx / ts-node
npx tsx main.ts
```

Example output:

```
3AM: portfolio -4.2%, bot says 'buying the dip' again. The dip keeps dipping. Send snacks.
```

## Files

- `main.ts` — status line generator
- `README.md` — this file
- `LICENSE` — MIT license

## License

MIT — see [LICENSE](./LICENSE).
