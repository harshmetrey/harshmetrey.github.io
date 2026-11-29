import { useEffect, useState } from 'react';

const nf = new Intl.NumberFormat('en-IN');

/** Live monthly downloads from the public npm API. Renders nothing until data arrives (or if it fails). */
export function NpmDownloads({ pkg }: { pkg: string }) {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://api.npmjs.org/downloads/point/last-month/${pkg}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { downloads?: number } | null) => {
        if (d && typeof d.downloads === 'number' && d.downloads > 0) setCount(d.downloads);
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, [pkg]);
  if (count === null) return null;
  return <span className="pkg-stat">{nf.format(count)} downloads last month</span>;
}
