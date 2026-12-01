import { useEffect, useState } from 'react';

// Free, no-signup counter API (CORS-enabled). Keys stay alive as long as they're read at least every 6 months.
const API = 'https://abacus.jasoncameron.dev';
const NAMESPACE = 'harshmetrey.github.io';
const KEY = 'unique-visitors';
const SEEN_FLAG = 'hm:counted-visit';
const nf = new Intl.NumberFormat('en-IN');

function hasBeenCounted(): boolean {
  try {
    return localStorage.getItem(SEEN_FLAG) === '1';
  } catch {
    return true; // storage blocked: don't count, so repeat loads can't inflate the number
  }
}

function markCounted() {
  try {
    localStorage.setItem(SEEN_FLAG, '1');
  } catch {
    /* ignore */
  }
}

/**
 * Unique-visitor counter: each browser increments the count once, ever.
 * Later visits (and local dev) only read the current value.
 * Renders nothing until the number arrives, or if the API is unreachable.
 */
export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    const shouldCount = !import.meta.env.DEV && !hasBeenCounted();
    const action = shouldCount ? 'hit' : 'get';

    fetch(`${API}/${action}/${NAMESPACE}/${KEY}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { value?: number } | null) => {
        if (!d || typeof d.value !== 'number') return;
        if (shouldCount) markCounted();
        setCount(d.value);
      })
      .catch(() => {});

    return () => ctrl.abort();
  }, []);

  if (count === null) return null;
  return (
    <p className="visitors">
      {nf.format(count)} unique {count === 1 ? 'visitor' : 'visitors'}
    </p>
  );
}
