'use client';

import { useState, useEffect, useRef } from 'react';

// Generate random technical log entries
const logTemplates = [
  () => `[INFO] Processing request ${Math.floor(Math.random() * 9999).toString().padStart(4, '0')}`,
  () => `[SYS] Memory allocation: ${Math.floor(Math.random() * 512) + 128}MB`,
  () => `[NET] Packet received from ${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
  () => `[CPU] Thread ${Math.floor(Math.random() * 16)} idle`,
  () => `[I/O] Buffer flush complete`,
  () => `[AUTH] Token refresh: 0x${Array.from({ length: 8 }, () => Math.floor(Math.random() * 16).toString(16).toUpperCase()).join('')}`,
  () => `[CACHE] Hit ratio: ${(Math.random() * 30 + 70).toFixed(1)}%`,
  () => `[DB] Query executed in ${Math.floor(Math.random() * 50) + 5}ms`,
  () => `[SYNC] Delta: +${(Math.random() * 100).toFixed(2)}μs`,
  () => `[LOAD] Balancer check: OK`,
  () => `[SEC] Handshake verified`,
  () => `[API] Response code: 200`,
  () => `[TASK] Queue depth: ${Math.floor(Math.random() * 32)}`,
  () => `[MEM] GC cycle: ${Math.floor(Math.random() * 100)}ms`,
  () => `[NET] Latency: ${Math.floor(Math.random() * 30) + 5}ms`,
  // Spacer/separator entries (duplicated for higher frequency)
  () => '',
  () => '',
  () => '',
  () => '...',
  () => '...',
  () => '-'.repeat(Math.floor(Math.random() * 20) + 10),
  () => '-'.repeat(Math.floor(Math.random() * 20) + 10),
];

// Highlighted status messages that appear periodically
const highlightedMessages = [
  'STATUS: NOMINAL',
  'SYNC COMPLETE',
  'CHECKPOINT OK',
  'BUFFER READY',
  'STREAM ACTIVE',
  'NODE VERIFIED',
  'LINK STABLE',
];

interface LogLine {
  text: string;
  highlighted: boolean;
}

const generateRegularEntry = (): LogLine => {
  const template = logTemplates[Math.floor(Math.random() * logTemplates.length)];
  return { text: template(), highlighted: false };
};

const generateHighlightedEntry = (): LogLine => {
  const message = highlightedMessages[Math.floor(Math.random() * highlightedMessages.length)];
  return { text: message, highlighted: true };
};

interface ScrollingConsoleProps {
  maxLines?: number;
}

export default function ScrollingConsole({ maxLines = 18 }: ScrollingConsoleProps) {
  const [mounted, setMounted] = useState(false);
  const [lines, setLines] = useState<LogLine[]>([]);
  const lineCountRef = useRef(0);
  const lastHighlightRef = useRef(-15);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize after mount
  useEffect(() => {
    setMounted(true);
    // Start with initial lines - include some guaranteed spacers
    const initialLines: LogLine[] = [];
    for (let i = 0; i < maxLines; i++) {
      // Force spacers at specific positions for variety
      if (i === 3) {
        initialLines.push({ text: '...', highlighted: false });
      } else if (i === 8) {
        initialLines.push({ text: '-'.repeat(18), highlighted: false });
      } else if (i === 13) {
        initialLines.push({ text: '', highlighted: false });
      } else {
        initialLines.push(generateRegularEntry());
      }
    }
    setLines(initialLines);
    lineCountRef.current = maxLines;
  }, [maxLines]);

  // Add new lines periodically
  useEffect(() => {
    if (!mounted) return;

    const interval = setInterval(() => {
      lineCountRef.current += 1;
      const currentCount = lineCountRef.current;

      // Check if we should highlight (every ~15 lines, but not adjacent)
      const sinceLastHighlight = currentCount - lastHighlightRef.current;
      const shouldHighlight = sinceLastHighlight >= 15 && currentCount % 15 === 0;

      let newEntry: LogLine;
      if (shouldHighlight) {
        newEntry = generateHighlightedEntry();
        lastHighlightRef.current = currentCount;
      } else {
        newEntry = generateRegularEntry();
      }

      setLines(prevLines => {
        const newLines = [...prevLines, newEntry];
        // Keep only the last maxLines
        if (newLines.length > maxLines) {
          return newLines.slice(-maxLines);
        }
        return newLines;
      });
    }, 400 + Math.random() * 300); // Vary timing slightly

    return () => clearInterval(interval);
  }, [mounted, maxLines]);

  // Auto-scroll to bottom when new lines are added
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [lines]);

  if (!mounted) {
    return (
      <div
        className="w-full h-[200px] overflow-hidden text-yellow/40 text-[9px] leading-[11px] tracking-wide"
        style={{ fontFamily: 'var(--font-space-mono)' }}
      >
        <div className="whitespace-nowrap">[SYS] Initializing...</div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-[200px] overflow-hidden text-yellow/40 text-[9px] leading-[11px] tracking-wide"
      style={{ fontFamily: 'var(--font-space-mono)' }}
    >
      {lines.map((line, index) => (
        <div key={`${index}-${line.text}-${index}`} className="whitespace-nowrap">
          {line.highlighted ? (
            <span className="bg-yellow/40 px-1">{line.text}</span>
          ) : (
            line.text || '\u00A0'
          )}
        </div>
      ))}
    </div>
  );
}
