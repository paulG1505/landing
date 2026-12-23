'use client';

import { useEffect, useState } from 'react';
import type { LoadResult } from './api';

type Loader<T> = () => Promise<LoadResult<T>>;

/** `load` must be memoized: a new function is a new request. */
export function useLoad<T>(load: Loader<T>, onExpired: () => void) {
  const [attempt, setAttempt] = useState(0);
  const [settled, setSettled] = useState<{ load: Loader<T>; attempt: number; result: LoadResult<T> } | null>(null);

  useEffect(() => {
    let stale = false;
    load().then((result) => {
      if (stale) return;
      if (!result.ok && result.reason === 'expired') onExpired();
      else setSettled({ load, attempt, result });
    });
    return () => {
      stale = true;
    };
  }, [load, attempt, onExpired]);

  const current = settled?.load === load && settled.attempt === attempt;
  return { result: current ? settled.result : null, retry: () => setAttempt((value) => value + 1) };
}
