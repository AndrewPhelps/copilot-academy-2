'use client';

import { useState, useEffect } from 'react';

// Generate random hex string
const randomHex = (length: number) => {
  return Array.from({ length }, () =>
    Math.floor(Math.random() * 16).toString(16).toUpperCase()
  ).join('');
};

// Generate random number in range
const randomInRange = (min: number, max: number, decimals = 0) => {
  const value = Math.random() * (max - min) + min;
  return decimals > 0 ? value.toFixed(decimals) : Math.floor(value).toString();
};

// Generate random IP-like string
const randomIP = () => {
  return `${randomInRange(10, 255)}.${randomInRange(0, 255)}.${randomInRange(0, 255)}.${randomInRange(1, 254)}`;
};

interface TelemetryLine {
  label: string;
  getValue: () => string;
  updateInterval: number; // ms
}

// Top-left telemetry (3 lines)
const topLeftConfig: TelemetryLine[] = [
  { label: 'SYS_LOAD', getValue: () => `${randomInRange(12, 47)}%`, updateInterval: 1500 },
  { label: 'MEM_ALLOC', getValue: () => `${randomInRange(2048, 8192)}MB`, updateInterval: 2000 },
  { label: 'NET_LATENCY', getValue: () => `${randomInRange(8, 45)}ms`, updateInterval: 800 },
];

// Bottom-right telemetry (4 lines)
const bottomRightConfig: TelemetryLine[] = [
  { label: 'PKT_STREAM', getValue: () => `0x${randomHex(8)}`, updateInterval: 150 },
  { label: 'NODE_ADDR', getValue: () => randomIP(), updateInterval: 5000 },
  { label: 'SYNC_DELTA', getValue: () => `+${randomInRange(0, 999, 2)}μs`, updateInterval: 300 },
  { label: 'PROC_QUEUE', getValue: () => `${randomInRange(1, 128)}`, updateInterval: 1200 },
];

// Static placeholder values for SSR
const topLeftPlaceholders = ['---', '---', '---'];
const bottomRightPlaceholders = ['0x--------', '---.---.---.---', '+---.--μs', '---'];

export default function SystemTelemetry() {
  const [mounted, setMounted] = useState(false);
  const [topLeftValues, setTopLeftValues] = useState<string[]>(topLeftPlaceholders);
  const [bottomRightValues, setBottomRightValues] = useState<string[]>(bottomRightPlaceholders);

  // Initialize values only after mount to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
    setTopLeftValues(topLeftConfig.map(config => config.getValue()));
    setBottomRightValues(bottomRightConfig.map(config => config.getValue()));
  }, []);

  useEffect(() => {
    if (!mounted) return;

    // Create intervals for top-left
    const topLeftIntervals = topLeftConfig.map((config, index) => {
      return setInterval(() => {
        setTopLeftValues(prev => {
          const newValues = [...prev];
          newValues[index] = config.getValue();
          return newValues;
        });
      }, config.updateInterval);
    });

    // Create intervals for bottom-right
    const bottomRightIntervals = bottomRightConfig.map((config, index) => {
      return setInterval(() => {
        setBottomRightValues(prev => {
          const newValues = [...prev];
          newValues[index] = config.getValue();
          return newValues;
        });
      }, config.updateInterval);
    });

    return () => {
      topLeftIntervals.forEach(interval => clearInterval(interval));
      bottomRightIntervals.forEach(interval => clearInterval(interval));
    };
  }, [mounted]);

  return (
    <>
      {/* Top-left telemetry */}
      <div
        className="fixed top-6 left-6 z-10 pointer-events-none select-none"
        style={{ fontFamily: 'var(--font-space-mono)' }}
      >
        <div className="text-yellow/50 text-[10px] leading-relaxed tracking-wider">
          {topLeftConfig.map((config, index) => (
            <div key={config.label} className="whitespace-nowrap">
              <span className="opacity-60">{config.label}:</span>{' '}
              <span className="tabular-nums">{topLeftValues[index]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom-right telemetry */}
      <div
        className="fixed bottom-6 right-6 z-10 pointer-events-none select-none text-right"
        style={{ fontFamily: 'var(--font-space-mono)' }}
      >
        <div className="text-yellow/50 text-[10px] leading-relaxed tracking-wider">
          {bottomRightConfig.map((config, index) => (
            <div key={config.label} className="whitespace-nowrap">
              <span className="tabular-nums">{bottomRightValues[index]}</span>{' '}
              <span className="opacity-60">:{config.label}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
