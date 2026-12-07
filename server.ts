import 'dotenv/config';
import express from 'express';
import multer from 'multer';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import { validateUploadFileMeta } from './src/utils/mathFormatting.ts';
import {
  analyzeUploadedFile,
  generateProblemHint,
  generateStepByStepSolution,
} from './server/geminiService.ts';
import {
  findProblemById,
  loadStore,
  mergeAnalyzedMaterial,
  removeUserDocument,
  saveProblemHint,
  saveProblemSolution,
} from './server/store.ts';

const PORT = 3000;
const app = express();

app.use(express.json({ limit: '5mb' }));

// Serve official MathJax SVG bundle and font data locally (zero external CDN dependency)
const mathjaxDir = path.resolve(process.cwd(), 'node_modules/mathjax');
const mathjaxFontDir = path.resolve(
  process.cwd(),
  'node_modules/@mathjax/mathjax-newcm-font',
);
app.use('/mathjax', express.static(mathjaxDir, { maxAge: '7d' }));
app.use('/mathjax-newcm', express.static(mathjaxFontDir, { maxAge: '7d' }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 25 * 1024 * 1024,
    files: 10,
  },
});

app.get('/api/materials', (_req, res) => {
  try {
    const store = loadStore();
    res.json(store);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Nie udało się wczytać materiałów.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/materials/analyze', upload.array('files', 10), async (req, res) => {
  try {
    const files = (req.files as Express.Multer.File[]) ?? [];
    if (files.length === 0) {
      res.status(400).json({
        error: 'Nie wybrano żadnego pliku. Dodaj co najmniej jeden plik PDF, JPG lub PNG.',
      });
      return;
    }

    for (const file of files) {
      const validationError = validateUploadFileMeta({
        name: file.originalname,
        type: file.mimetype,
        size: file.size,
      });
      if (validationError) {
        res.status(400).json({ error: validationError });
        return;
      }
    }

    const addedDocuments = [];
    const allWarnings: string[] = [];

    for (const file of files) {
      const { document, topics } = await analyzeUploadedFile({
        originalname: file.originalname,
        mimetype: file.mimetype,
        buffer: file.buffer,
      });
      mergeAnalyzedMaterial(document, topics);
      addedDocuments.push(document);
      if (document.warnings?.length) {
        allWarnings.push(...document.warnings);
      }
    }

    const updatedStore = loadStore();
    res.json({
      store: updatedStore,
      addedDocuments,
      warnings: allWarnings,
    });
  } catch (err) {
    console.error('Error analyzing uploaded materials:', err);
    const message =
      err instanceof Error
        ? err.message
        : 'Wystąpił błąd podczas analizy przesłanych plików przez Gemini.';
    res.status(500).json({ error: message });
  }
});

app.delete('/api/materials/:docId', (req, res) => {
  const { docId } = req.params;
  const result = removeUserDocument(docId);
  if (!result.removed) {
    res.status(400).json({ error: result.error || 'Nie można usunąć dokumentu.' });
    return;
  }
  res.json({ store: result.store });
});

app.post('/api/problems/:problemId/solution', async (req, res) => {
  try {
    const { problemId } = req.params;
    const found = findProblemById(problemId);
    if (!found) {
      res.status(404).json({ error: 'Nie znaleziono wskazanego zadania.' });
      return;
    }

    if (found.problem.solution) {
      res.json({ solution: found.problem.solution, cached: true });
      return;
    }

    const solution = await generateStepByStepSolution(
      found.problem,
      found.subtopic.title,
    );
    saveProblemSolution(problemId, solution);
    res.json({ solution, cached: false });
  } catch (err) {
    console.error('Error generating solution:', err);
    const message =
      err instanceof Error
        ? err.message
        : 'Nie udało się wygenerować rozwiązania dla tego zadania.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/problems/:problemId/hint', async (req, res) => {
  try {
    const { problemId } = req.params;
    const found = findProblemById(problemId);
    if (!found) {
      res.status(404).json({ error: 'Nie znaleziono wskazanego zadania.' });
      return;
    }

    if (found.problem.hint) {
      res.json({ hint: found.problem.hint, cached: true });
      return;
    }

    const hint = await generateProblemHint(found.problem, found.subtopic.title);
    saveProblemHint(problemId, hint);
    res.json({ hint, cached: false });
  } catch (err) {
    console.error('Error generating hint:', err);
    const message =
      err instanceof Error
        ? err.message
        : 'Nie udało się wygenerować wskazówki dla tego zadania.';
    res.status(500).json({ error: message });
  }
});

async function startServer(): Promise<void> {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
