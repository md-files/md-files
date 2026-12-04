# Accessibility

We want Project Name to work for everyone, including people who use screen readers, keyboards,
magnification, voice control or other assistive technology.

## Our goal

We aim to meet [WCAG 2.2](https://www.w3.org/TR/WCAG22/) level **AA** for everything users see and use.

## Supported environments

We test with:

| Assistive technology | Browser | Platform |
|---|---|---|
| NVDA | Firefox, Chrome | Windows |
| VoiceOver | Safari | macOS, iOS |
| TalkBack | Chrome | Android |
| Keyboard only | All supported browsers | All |

## Known barriers

We know about these problems and are working on them:

| Barrier | Affects | Workaround | Tracking |
|---|---|---|---|
| Charts have no text alternative | Screen reader users | Use the "Show as table" button under each chart | [#210](https://github.com/your-org/your-repo/issues/210) |
| The date picker can't be used with a keyboard | Keyboard users | Type the date in the text field | [#198](https://github.com/your-org/your-repo/issues/198) |

## Report a barrier

Found something you can't use? Please tell us:

- [Open an issue](https://github.com/your-org/your-repo/issues/new?labels=accessibility) with the `accessibility` label, or
- email **accessibility@example.com** if you'd rather not post in public.

Tell us what you were trying to do, what got in the way, and which assistive technology and browser you use.
We aim to reply within **5 business days**.

## For contributors

- Every pull request that changes the UI must work with a keyboard alone.
- Images need meaningful `alt` text; decorative images use `alt=""`.
- Text must meet a contrast ratio of at least 4.5:1.
- Run `npm run test:a11y` before submitting.

_Last reviewed: 2026-12-01_
