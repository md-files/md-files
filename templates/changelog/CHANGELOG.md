# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Short description of a new feature ([#123](https://github.com/your-org/your-repo/pull/123)).

## [1.1.0] - 2026-11-20

### Added
- `timeout` option for `parse()`.

### Changed
- `parse()` is 2x faster on large inputs.

### Deprecated
- `parseSync()`: use `parse()` instead. It will be removed in 2.0.

### Fixed
- Crash when the input is empty ([#118](https://github.com/your-org/your-repo/issues/118)).

## [1.0.0] - 2026-09-01

### Added
- First stable release.

### Security
- Inputs are now size-limited to prevent memory exhaustion.

[Unreleased]: https://github.com/your-org/your-repo/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/your-org/your-repo/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/your-org/your-repo/releases/tag/v1.0.0
