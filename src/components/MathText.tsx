import { memo, useEffect, useRef } from 'react';
import {
  ensureDisplayMathDelimiters,
  parseRichMathSegments,
} from '../utils/mathFormatting.ts';

declare global {
  interface Window {
    MathJax?: {
      typesetPromise?: (elements?: HTMLElement[]) => Promise<void>;
      typesetClear?: (elements?: HTMLElement[]) => void;
      startup?: {
        promise?: Promise<void>;
      };
    };
  }
}

const pendingElements = new Set<HTMLElement>();
let flushScheduled = false;
let typesetChain: Promise<void> = Promise.resolve();
let mathJaxReadyPromise: Promise<boolean> | null = null;

function waitForMathJaxReady(): Promise<boolean> {
  if (window.MathJax?.typesetPromise && !window.MathJax.startup?.promise) {
    return Promise.resolve(true);
  }
  if (!mathJaxReadyPromise) {
    mathJaxReadyPromise = (async () => {
      let waited = 0;
      while (!window.MathJax?.typesetPromise && waited < 6000) {
        await new Promise((r) => setTimeout(r, 40));
        waited += 40;
      }
      if (!window.MathJax?.typesetPromise) {
        mathJaxReadyPromise = null;
        return false;
      }
      if (window.MathJax.startup?.promise) {
        await window.MathJax.startup.promise;
      }
      return true;
    })();
  }
  return mathJaxReadyPromise;
}

function flushMathJaxBatch(): void {
  flushScheduled = false;
  const batch = Array.from(pendingElements).filter((el) => el.isConnected);
  pendingElements.clear();
  if (batch.length === 0) return;

  typesetChain = typesetChain
    .then(async () => {
      const ready = await waitForMathJaxReady();
      if (!ready || !window.MathJax?.typesetPromise) return;

      const connected = batch.filter((el) => el.isConnected);
      if (connected.length === 0) return;

      window.MathJax.typesetClear?.(connected);
      await window.MathJax.typesetPromise(connected);
    })
    .catch((err) => {
      console.error('MathJax typeset error:', err);
    });
}

function queueMathJaxTypeset(element: HTMLElement): void {
  pendingElements.add(element);
  if (!flushScheduled) {
    flushScheduled = true;
    if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(() => {
        flushMathJaxBatch();
      });
    } else {
      setTimeout(flushMathJaxBatch, 0);
    }
  }
}

interface MathTextProps {
  text: string;
  className?: string;
}

export const MathText = memo(function MathText({
  text,
  className = '',
}: MathTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    queueMathJaxTypeset(el);
    return () => {
      pendingElements.delete(el);
    };
  }, [text]);

  const paragraphs = text.split('\n');

  return (
    <div
      key={text}
      ref={containerRef}
      className={`leading-relaxed text-slate-800 dark:text-slate-200 ${className}`}
    >
      {paragraphs.map((line, lineIdx) => {
        const segments = parseRichMathSegments(line);
        if (segments.length === 0) {
          return <div key={lineIdx} className="h-2" />;
        }
        return (
          <div key={lineIdx} className={lineIdx > 0 ? 'mt-1.5' : ''}>
            {segments.map((seg, segIdx) => {
              if (seg.type === 'bold') {
                return (
                  <strong
                    key={segIdx}
                    className="font-semibold text-slate-950 dark:text-white"
                  >
                    {seg.content}
                  </strong>
                );
              }
              if (seg.type === 'display-math') {
                return (
                  <div
                    key={segIdx}
                    className="my-2.5 overflow-x-auto rounded-xl border border-teal-200/80 bg-white/95 px-4 py-2.5 text-slate-950 shadow-[0_1px_2px_rgba(15,23,42,0.03)] dark:border-teal-500/30 dark:bg-[#0B1426] dark:text-slate-50"
                  >
                    {seg.content}
                  </div>
                );
              }
              return <span key={segIdx}>{seg.content}</span>;
            })}
          </div>
        );
      })}
    </div>
  );
});

interface MathBlockProps {
  latex: string;
  className?: string;
}

export const MathBlock = memo(function MathBlock({
  latex,
  className = '',
}: MathBlockProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const delimited = ensureDisplayMathDelimiters(latex);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !delimited) return;
    queueMathJaxTypeset(el);
    return () => {
      pendingElements.delete(el);
    };
  }, [delimited]);

  if (!delimited) return null;

  return (
    <div
      key={delimited}
      ref={containerRef}
      className={`overflow-x-auto rounded-xl border border-teal-200/90 bg-white px-4 py-3.5 text-slate-950 shadow-[0_1px_2px_rgba(15,23,42,0.03)] dark:border-teal-500/35 dark:bg-[#0B1426] dark:text-slate-50 ${className}`}
    >
      {delimited}
    </div>
  );
});
