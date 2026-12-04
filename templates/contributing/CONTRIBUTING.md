# Contributing to Project Name

Thanks for taking the time to help! Every contribution counts: bug reports, ideas, docs, tests and code.

## Ways to help

- **Report a bug:** [open an issue](https://github.com/your-org/your-repo/issues/new?template=bug_report.yml) with steps to reproduce it.
- **Suggest an idea:** [open a feature request](https://github.com/your-org/your-repo/issues/new?template=feature_request.yml) and describe the problem it solves.
- **Improve the docs:** fix a typo, clarify a step, add an example.
- **Write code:** look for issues labeled [`good first issue`](https://github.com/your-org/your-repo/labels/good%20first%20issue).

Found a security problem? Don't open an issue: follow [SECURITY.md](SECURITY.md).

## Set up your environment

```sh
git clone https://github.com/your-org/your-repo.git
cd your-repo
npm install
npm test
```

## Make a change

1. **Fork** the repository and create a branch: `git checkout -b fix/short-description`.
2. **Make your change** and add or update tests.
3. **Check everything passes:** `npm test && npm run lint`.
4. **Commit** with a clear message, like `fix: handle empty input in parse()`.
5. **Open a pull request** and fill in the template. Link the issue it fixes (`Fixes #123`).

Small, focused pull requests are reviewed fastest. For a big change, open an issue first so we can agree on the approach.

## Coding style

- Formatting is automatic: run `npm run format` before committing.
- Write tests for new behavior and bug fixes.
- Keep public APIs documented in the README.

## Review process

A maintainer will review your pull request, usually within a week. We may ask for changes;
that's normal and not a rejection. Once approved, a maintainer merges it.

## Code of Conduct

This project follows our [Code of Conduct](CODE_OF_CONDUCT.md). By taking part, you agree to follow it.

## License

By contributing, you agree that your contributions are licensed under the project's [license](LICENSE).
