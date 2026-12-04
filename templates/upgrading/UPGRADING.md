# Upgrading

How to move between major versions of Project Name. For every change, see [CHANGELOG.md](CHANGELOG.md).

## From 1.x to 2.0

**Time needed:** about 15 minutes for most projects.

### 1. Update the package

```sh
npm install project-name@2
```

### 2. Breaking changes

#### `parseSync()` was removed

Use `parse()`, which is now synchronous by default.

```diff
- const result = parseSync(input);
+ const result = parse(input);
```

#### Node.js 18 is no longer supported

2.0 needs Node.js 20 or later.

#### The `strict` option is now on by default

To keep the old behavior:

```js
parse(input, { strict: false });
```

### 3. Check it works

Run your tests. If something breaks that isn't listed here, please
[open an issue](https://github.com/your-org/your-repo/issues/new?template=bug_report.yml).

## Older versions

- [From 0.x to 1.0](https://github.com/your-org/your-repo/blob/v1.0.0/UPGRADING.md)
