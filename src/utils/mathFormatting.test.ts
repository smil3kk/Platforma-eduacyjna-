import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ensureDisplayMathDelimiters,
  parseRichMathSegments,
  validateUploadFileMeta,
} from './mathFormatting';

test('parseRichMathSegments preserves inline math, display math, and bold text', () => {
  const input =
    'Oblicz **wyznacznik** macierzy $A$ gdzie \\[A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}\\] oraz $x > 0$.';
  const segments = parseRichMathSegments(input);

  assert.deepEqual(
    segments.map((s) => s.type),
    ['text', 'bold', 'text', 'inline-math', 'text', 'display-math', 'text', 'inline-math', 'text'],
  );
  assert.equal(segments[1].content, 'wyznacznik');
  assert.equal(segments[3].content, '$A$');
  assert.ok(segments[5].content.includes('\\begin{bmatrix}'));
});

test('ensureDisplayMathDelimiters wraps bare LaTeX and keeps existing delimiters', () => {
  const bare = '\\begin{vmatrix} 1 & 2 \\\\ 3 & 4 \\end{vmatrix} = -2';
  assert.equal(
    ensureDisplayMathDelimiters(bare),
    `\\[\n${bare}\n\\]`,
  );

  const alreadyWrapped = '\\[x = 5\\]';
  assert.equal(ensureDisplayMathDelimiters(alreadyWrapped), alreadyWrapped);
});

test('validateUploadFileMeta accepts PDF, JPG, PNG and rejects unsupported or empty files', () => {
  assert.equal(
    validateUploadFileMeta({ name: 'notatki.pdf', type: 'application/pdf', size: 1024 }),
    null,
  );
  assert.equal(
    validateUploadFileMeta({ name: 'tablica.png', type: 'image/png', size: 2048 }),
    null,
  );
  assert.ok(
    validateUploadFileMeta({ name: 'skrypt.exe', type: 'application/octet-stream', size: 100 }),
  );
  assert.ok(
    validateUploadFileMeta({ name: 'pusty.pdf', type: 'application/pdf', size: 0 }),
  );
});
