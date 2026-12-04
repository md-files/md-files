// Checks every file in templates/: encoding, line endings, front matter, placeholders,
// and that the README links to it. Usage: node scripts/check.mjs
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const readme = readFileSync(join(ROOT, 'README.md'), 'utf8');

const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));

function frontMatter(text) {
  if (!text.startsWith('---\n')) return null;
  const end = text.indexOf('\n---\n', 4);
  if (end < 0) return null;
  return Object.fromEntries(
    text
      .slice(4, end)
      .split('\n')
      .map((l) => /^([\w-]+):\s*(.*)$/.exec(l))
      .filter(Boolean)
      .map((m) => [m[1], m[2].trim()]),
  );
}

let failed = 0;
const files = walk(join(ROOT, 'templates'));
for (const file of files) {
  const rel = relative(ROOT, file).replace(/\\/g, '/');
  const buf = readFileSync(file);
  const text = buf.toString('utf8');
  const problems = [];

  if (buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) problems.push('starts with a byte order mark');
  if (Buffer.compare(Buffer.from(text, 'utf8'), buf) !== 0) problems.push('not valid UTF-8');
  if (text.includes('\r')) problems.push('uses CRLF line endings; use LF');
  if (!text.endsWith('\n')) problems.push('does not end with a newline');
  if (/\n\n\n/.test(text)) problems.push('has more than one blank line in a row');

  // Placeholders only: example.com addresses, your-org/your-repo links.
  for (const m of text.matchAll(/[\w.+-]+@([\w-]+\.)+[a-z]{2,}/gi)) {
    if (!/@example\.com$/i.test(m[0])) problems.push(`real-looking email "${m[0]}"; use name@example.com`);
  }
  for (const m of text.matchAll(/github\.com\/([\w.-]+)\/([\w.-]+)/g)) {
    const ok = m[1] === 'your-org' || ['github-linguist', 'agentsmd'].includes(m[1]);
    if (!ok) problems.push(`links to a real repository "${m[0]}"; use your-org/your-repo`);
  }

  if (/\.(ya?ml|cff)$/.test(file) && /^\t/m.test(text)) problems.push('YAML must be indented with spaces, not tabs');

  if (file.endsWith('.mdc') || file.endsWith('.instructions.md') || basename(file) === 'SKILL.md') {
    const fm = frontMatter(text);
    if (!fm) problems.push('must start with a front matter block (--- … ---)');
    else if (basename(file) === 'SKILL.md') {
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(fm.name ?? '')) problems.push('SKILL.md "name" must be lowercase words joined by hyphens');
      if (fm.name !== basename(dirname(file))) problems.push(`SKILL.md "name" (${fm.name}) must match its folder (${basename(dirname(file))})`);
      if (!fm.description || fm.description.length < 40) problems.push('SKILL.md needs a "description" that says what it does and when to use it');
    } else if (file.endsWith('.mdc') && !('alwaysApply' in fm)) problems.push('.mdc rules need "alwaysApply" in front matter');
    else if (file.endsWith('.instructions.md') && !fm.applyTo) problems.push('.instructions.md needs "applyTo" in front matter');
  }

  if (!readme.includes(`(${rel})`) && !readme.includes(`/main/${rel})`)) problems.push('not linked from README.md');

  if (problems.length) {
    failed++;
    console.error(`✖ ${rel}\n${problems.map((p) => `    ${p}`).join('\n')}`);
  }
}

console.log(failed ? `\n✖ ${failed} of ${files.length} templates have problems` : `✔ All ${files.length} templates are OK`);
process.exit(failed ? 1 : 0);
