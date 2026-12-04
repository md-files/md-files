# Contributing to md-files

Thanks for helping make every repository better!

## Good contributions

- **A new template:** a file that isn't covered yet, or a new variant of one that is (a README for a CLI, a SECURITY.md for firmware…).
- **A better template:** clearer wording, a more realistic example, a fixed or outdated detail.
- **A new AI tool:** when a coding tool starts reading a new file, add it to the "Which tool reads which file" table, with a link to the tool's docs.
- **Translations** of the README.

Have an idea but no time? [Open an issue](https://github.com/md-files/md-files/issues/new?template=template.yml).

## Rules for templates

1. **Put it in `templates/<file>/`**, using the real file name (`README.md`, `SECURITY.md`…), so a download has the right name.
2. **Use placeholders only:** `Project Name`, `your-org/your-repo`, `your-github-username`, `name@example.com`, `https://example.com`. No real people, companies or repositories.
3. **Explain where it goes** in a comment at the top if it isn't the repo root (for example `<!-- Save as .github/pull_request_template.md -->`).
4. **Keep it short and useful:** every line should earn its place. Prefer a realistic example over "Lorem ipsum".
5. **Cite your source** for anything tool- or GitHub-specific (front matter fields, file locations), in your pull request.
6. **Link it from the README:** the file table and the file's section.

## Check your change

No dependencies needed, just Node.js 18+:

```sh
node scripts/check.mjs
```

It checks every template for UTF-8 and LF line endings, placeholder-only emails and links, valid front matter for `SKILL.md`, `.mdc` and `.instructions.md` files, and that the README links to it. CI runs the same check on every pull request.

## License

By contributing, you agree that your contributions are released under [MIT-0](LICENSE), so anyone can use them freely.
