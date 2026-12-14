# colorify

A tiny, dependency-free helper for adding ANSI colours and text styles to console output. Ships with TypeScript types.

## Installation

```bash
npm install @pavelkv94/colorify
# or
yarn add @pavelkv94/colorify
```

## Usage

```js
// CommonJS
const { applyColor, colors } = require("@pavelkv94/colorify");
// ES modules
import { applyColor, colors } from "@pavelkv94/colorify";

// text colour
console.log(applyColor("This is red text!", colors.textColor.red));

// several styles: pass them as separate arguments...
console.log(applyColor("Black on yellow", colors.bgColor.bgYellow, colors.textColor.black));
// ...or concatenate them
console.log(applyColor("Black on yellow", colors.bgColor.bgYellow + colors.textColor.black));

// decoration
console.log(applyColor("Underlined", colors.decoration.underline));

// nesting keeps the outer style after the inner fragment
const error = applyColor("disk full", colors.textColor.red);
console.log(applyColor(`warn: ${error}, retrying`, colors.bgColor.bgYellow));
```

### Disabling colours

Set the [`NO_COLOR`](https://no-color.org) environment variable to any non-empty value and `applyColor` returns plain text:

```bash
NO_COLOR=1 node app.js
```

## API

### `applyColor(text, ...colorCodes)`

Wraps `text` in the given ANSI codes followed by a reset and returns the resulting string.

| Parameter | Type | Description |
|---|---|---|
| `text` | `unknown` | Value to style; converted with `String()` |
| `...colorCodes` | `string[]` | One or more codes from `colors` (or any ANSI SGR sequence) |

Returns `text` unchanged when no code is given or `NO_COLOR` is set.

### `colors`

| Group | Keys |
|---|---|
| `colors.textColor` | `black`, `red`, `green`, `yellow`, `blue`, `magenta`, `cyan`, `white` |
| `colors.bgColor` | `bgBlack`, `bgRed`, `bgGreen`, `bgYellow`, `bgBlue`, `bgMagenta`, `bgCyan`, `bgWhite` |
| `colors.decoration` | `reset`, `bright`, `dim`, `italic`\*, `underline`, `inverse`, `hidden`, `strikethrough`\* |

\* not supported by every terminal.

## Development

```bash
npm test           # node:test suite
npm run typecheck  # checks index.d.ts against type-tests/consumer.ts
```

## License

Apache-2.0
