import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  FolderOpen,
  Loader2,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { LearningStoreData, SourceDocument } from '../types/math.ts';
import { validateUploadFileMeta } from '../utils/mathFormatting.ts';

interface UploadMaterialsModalProps {
  open: boolean;
  documents: SourceDocument[];
  onClose: () => void;
  onStoreUpdated: (nextStore: LearningStoreData) => void;
}

export function UploadMaterialsModal({
  open,
  documents,
  onClose,
  onStoreUpdated,
}: UploadMaterialsModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState<{
    message: string;
    warnings: string[];
  } | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (!open || uploading) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, uploading, onClose]);

  if (!open) return null;

  const handleFilesAdded = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setValidationError(null);
    setUploadResult(null);

    const nextValid: File[] = [];
    for (const file of Array.from(fileList)) {
      const err = validateUploadFileMeta({
        name: file.name,
        type: file.type,
        size: file.size,
      });
      if (err) {
        setValidationError(err);
        return;
      }
      nextValid.push(file);
    }

    setSelectedFiles((prev) => {
      const existingNames = new Set(prev.map((f) => `${f.name}-${f.size}`));
      const deduped = nextValid.filter(
        (f) => !existingNames.has(`${f.name}-${f.size}`),
      );
      return [...prev, ...deduped];
    });
  };

  const handleRemoveQueuedFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, idx) => idx !== index));
    setValidationError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedFiles.length === 0) {
      setValidationError(
        'Najpierw wybierz co najmniej jeden plik PDF, JPG lub PNG do analizy.',
      );
      return;
    }

    setUploading(true);
    setValidationError(null);
    setUploadResult(null);

    try {
      const formData = new FormData();
      selectedFiles.forEach((file) => {
        formData.append('files', file);
      });

      const response = await fetch('/api/materials/analyze', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(
          data.error || 'Nie udało się przeanalizować przesłanych plików.',
        );
      }

      onStoreUpdated(data.store);
      setSelectedFiles([]);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      setUploadResult({
        message: `Przeanalizowano i dodano ${data.addedDocuments?.length ?? 1} dokument(ów) do Twojej platformy.`,
        warnings: data.warnings ?? [],
      });
    } catch (err) {
      setValidationError(
        err instanceof Error
          ? err.message
          : 'Wystąpił błąd podczas wysyłania lub analizy plików.',
      );
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteDocument = async (docId: string) => {
    setDeletingId(docId);
    setValidationError(null);
    try {
      const response = await fetch(`/api/materials/${encodeURIComponent(docId)}`, {
        method: 'DELETE',
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Nie udało się usunąć dokumentu.');
      }
      onStoreUpdated(data.store);
    } catch (err) {
      setValidationError(
        err instanceof Error ? err.message : 'Błąd podczas usuwania dokumentu.',
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        aria-hidden="true"
        onClick={uploading ? undefined : onClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px]"
      />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-indigo-200/80 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#131D33]">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-gradient-to-r from-indigo-50/70 via-white to-violet-50/60 px-6 py-4 dark:border-slate-800 dark:from-indigo-950/50 dark:via-[#131D33] dark:to-violet-950/40">
          <h2
            id="upload-modal-title"
            className="font-display text-xl font-bold text-violet-950 dark:text-violet-100"
          >
            Dodaj moje materiały
          </h2>
          <button
            type="button"
            disabled={uploading}
            onClick={onClose}
            aria-label="Zamknij okno"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Prześlij własne pliki <strong>PDF, JPG lub PNG</strong> (notatki, zdjęcia
            zadań, kolokwia, wykłady). Gemini dokładnie przeanalizuje ich zawartość
            (obszerne PDF-y są automatycznie dzielone na mniejsze części), przygotuje
            teorię od absolutnych podstaw oraz wybierze zadania wyłącznie z Twoich plików.
          </p>

          {/* Upload Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (!uploading) {
                  handleFilesAdded(e.dataTransfer.files);
                }
              }}
              className="rounded-2xl border-2 border-dashed border-indigo-300 bg-indigo-50/35 p-6 text-center transition-colors hover:border-teal-500 dark:border-indigo-500/40 dark:bg-indigo-950/25 dark:hover:border-teal-400"
            >
              <Upload
                className="mx-auto h-7 w-7 text-teal-600 dark:text-teal-300"
                aria-hidden="true"
              />
              <p className="mt-2.5 text-sm font-semibold text-slate-900 dark:text-white">
                Przeciągnij pliki tutaj albo wybierz z dysku
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Obsługiwane formaty: PDF, JPG, PNG · maks. 25 MB na plik · do 10 plików naraz
              </p>
              <label
                htmlFor="math-files-input"
                className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-xl border border-indigo-200 bg-white px-4 py-2 text-sm font-semibold text-[#1E3A8A] hover:bg-indigo-50 dark:border-indigo-500/40 dark:bg-slate-900 dark:text-indigo-200 dark:hover:bg-slate-800"
              >
                Wybierz pliki
              </label>
              <input
                ref={fileInputRef}
                id="math-files-input"
                type="file"
                multiple
                disabled={uploading}
                accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                onChange={(e) => handleFilesAdded(e.target.files)}
                className="sr-only"
              />
            </div>

            {/* Selected Files Queue */}
            {selectedFiles.length > 0 && (
              <ul className="space-y-2">
                {selectedFiles.map((file, idx) => (
                  <li
                    key={`${file.name}-${idx}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900/80"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <FileText
                        className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-300"
                        aria-hidden="true"
                      />
                      <span className="truncate font-medium text-slate-900 dark:text-slate-100">
                        {file.name}
                      </span>
                      <span className="font-mono-num shrink-0 text-xs text-slate-500 dark:text-slate-400">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={uploading}
                      onClick={() => handleRemoveQueuedFile(idx)}
                      aria-label={`Usuń plik ${file.name} z kolejki`}
                      className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-40 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {validationError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-500/40 dark:bg-rose-950/45 dark:text-rose-200"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{validationError}</span>
              </div>
            )}

            {uploadResult && (
              <div className="space-y-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 dark:border-emerald-500/40 dark:bg-emerald-950/45 dark:text-emerald-200">
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{uploadResult.message}</span>
                </div>
                {uploadResult.warnings.length > 0 && (
                  <ul className="mt-1 space-y-1 text-xs text-amber-900 dark:text-amber-200">
                    {uploadResult.warnings.map((w, i) => (
                      <li key={i}>Uwaga odczytu: {w}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                disabled={uploading}
                onClick={onClose}
                className="min-h-[42px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Zamknij
              </button>
              <button
                type="submit"
                disabled={uploading}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#1E3A8A] via-blue-700 to-violet-700 px-5 py-2 text-sm font-semibold text-white shadow-xs transition-all hover:from-blue-800 hover:to-violet-800 disabled:opacity-60"
              >
                {uploading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Analizuję materiały w Gemini...</span>
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4 text-teal-200" aria-hidden="true" />
                    <span>Przeanalizuj pliki</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Loaded Source Documents Inventory */}
          <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
            <h3 className="font-display text-base font-bold text-violet-950 dark:text-violet-100">
              Wgrane materiały w Twojej bibliotece ({documents.length})
            </h3>
            {documents.length === 0 ? (
              <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-6 text-center dark:border-slate-700 dark:bg-slate-900/50">
                <FolderOpen
                  className="mx-auto h-7 w-7 text-slate-400"
                  aria-hidden="true"
                />
                <p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Nie masz jeszcze wgranych żadnych plików
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Prześlij swój pierwszy PDF lub zdjęcie notatek powyżej, aby zbudować
                  spersonalizowaną bibliotekę.
                </p>
              </div>
            ) : (
              <ul className="mt-3 space-y-2.5">
                {documents.map((doc) => (
                  <li
                    key={doc.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-700/80 dark:bg-slate-900/60"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                          <span className="truncate">{doc.fileName}</span>
                          {doc.pageCount && (
                            <>
                              <span aria-hidden="true" className="text-slate-400">
                                ·
                              </span>
                              <span className="font-mono-num text-xs font-normal text-slate-600 dark:text-slate-400">
                                {doc.pageCount} str.
                              </span>
                            </>
                          )}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {doc.summary}
                        </p>
                        {doc.warnings && doc.warnings.length > 0 && (
                          <div className="mt-2 text-xs text-amber-800 dark:text-amber-300">
                            Uwagi odczytu: {doc.warnings.join(' ')}
                          </div>
                        )}
                      </div>

                      {!doc.isBuiltIn && (
                        <button
                          type="button"
                          disabled={deletingId === doc.id}
                          onClick={() => handleDeleteDocument(doc.id)}
                          aria-label={`Usuń dokument ${doc.fileName}`}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-rose-50 hover:text-rose-700 dark:text-slate-400 dark:hover:bg-rose-950/60 dark:hover:text-rose-300"
                        >
                          {deletingId === doc.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          ) : (
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
