export interface ParsedSegment {
  type: 'text' | 'bold' | 'inline-math' | 'display-math';
  content: string;
}

/**
 * Splits prose containing **bold**, $inline math$, \(inline math\),
 * $$display math$$, and \[display math\] into structured segments so
 * React can safely render bold text while leaving MathJax delimiters intact.
 */
export function parseRichMathSegments(input: string): ParsedSegment[] {
  if (!input) return [];

  const pattern =
    /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?:[^$\\]|\\.)+?\$|\*\*[^*]+?\*\*)/g;

  const segments: ParsedSegment[] = [];
  let lastIndex = 0;

  for (const match of input.matchAll(pattern)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      segments.push({ type: 'text', content: input.slice(lastIndex, idx) });
    }

    const token = match[0];
    if (token.startsWith('$$') || token.startsWith('\\[')) {
      segments.push({ type: 'display-math', content: token });
    } else if (token.startsWith('$') || token.startsWith('\\(')) {
      segments.push({ type: 'inline-math', content: token });
    } else if (token.startsWith('**') && token.endsWith('**')) {
      segments.push({ type: 'bold', content: token.slice(2, -2) });
    } else {
      segments.push({ type: 'text', content: token });
    }

    lastIndex = idx + token.length;
  }

  if (lastIndex < input.length) {
    segments.push({ type: 'text', content: input.slice(lastIndex) });
  }

  return segments;
}

/**
 * Ensures standalone LaTeX expressions are wrapped in \[ ... \] if not already delimited.
 */
export function ensureDisplayMathDelimiters(latex: string): string {
  const trimmed = latex.trim();
  if (!trimmed) return '';
  if (
    (trimmed.startsWith('\\[') && trimmed.endsWith('\\]')) ||
    (trimmed.startsWith('$$') && trimmed.endsWith('$$'))
  ) {
    return trimmed;
  }
  return `\\[\n${trimmed}\n\\]`;
}

/**
 * Validates that uploaded files match allowed math study formats (PDF, JPG, PNG).
 */
export const ALLOWED_UPLOAD_MIME_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
]);

export const MAX_UPLOAD_FILE_BYTES = 25 * 1024 * 1024; // 25 MB per file

export function validateUploadFileMeta(file: {
  name: string;
  type: string;
  size: number;
}): string | null {
  const lower = file.name.toLowerCase();
  const extOk =
    lower.endsWith('.pdf') ||
    lower.endsWith('.jpg') ||
    lower.endsWith('.jpeg') ||
    lower.endsWith('.png');

  if (!ALLOWED_UPLOAD_MIME_TYPES.has(file.type) && !extOk) {
    return `Plik „${file.name}” ma nieobsługiwany format. Wybierz plik PDF, JPG lub PNG.`;
  }
  if (file.size === 0) {
    return `Plik „${file.name}” jest pusty.`;
  }
  if (file.size > MAX_UPLOAD_FILE_BYTES) {
    return `Plik „${file.name}” przekracza limit 25 MB.`;
  }
  return null;
}
