<!--
  README template for a library or package.
  Replace "project-name", "your-org/your-repo" and the example text. Delete any section you don't need.
-->

<div align="center">

# Project Name

**One sentence that says what it does and why someone would want it.**

[![CI](https://github.com/your-org/your-repo/actions/workflows/ci.yml/badge.svg)](https://github.com/your-org/your-repo/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/project-name.svg)](https://www.npmjs.com/package/project-name)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

[Install](#install) · [Quick start](#quick-start) · [API](#api) · [Contributing](#contributing)

</div>

## Why Project Name?

- **Fast:** what makes it quick, in one line.
- **Small:** no dependencies, 3 kB.
- **Typed:** full TypeScript types included.

## Install

```sh
npm install project-name
```

## Quick start

```js
import { parse } from 'project-name';

const result = parse('some input');
console.log(result); // → { ok: true }
```

## API

### `parse(input, options?)`

Parses `input` and returns a result object.

| Option | Type | Default | Description |
|---|---|---|---|
| `strict` | `boolean` | `false` | Throw on invalid input instead of returning an error |
| `timeout` | `number` | `5000` | Give up after this many milliseconds |

Returns `{ ok: boolean, value?: unknown, error?: string }`.

## FAQ

**Does it work in the browser?** Yes, in every modern browser.

**How is it different from other-library?** One honest sentence.

## Contributing

Bug reports, ideas and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) to get started,
and please follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Security

Please report vulnerabilities privately. See [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © Your Name
