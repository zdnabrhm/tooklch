# tooklch

Convert HEX colors to OKLCH format.

## Usage

```sh
bun run index.ts <hex> [hex...]
```

```sh
$ bun run index.ts '#ff6347' '#00ff00' '#fff'
#ff6347 → oklch(0.627 0.209 29.234)
#00ff00 → oklch(0.866 0.295 142.495)
#fff → oklch(1.000 0.000 none)
```

## Install

```sh
bun install
```
