'use client';

import { type FlatTranslations, getI18nTranslations, type Locale, onI18nRegistryChange } from '@videojs/core/i18n';
import { useEffect, useReducer } from 'react';

export function useRegistryEpoch(): number {
  const [epoch, invalidate] = useReducer((value: number) => value + 1, 0);

  useEffect(() => {
    return onI18nRegistryChange(() => invalidate());
  }, []);

  return epoch;
}

/**
 * Reads the registry's translations for `locale` as of `epoch`. The epoch is an argument so a memo around the read
 * depends on it: React Compiler keys a memo on the values its body passes on, and drops a bare `void epoch;`.
 */
export function getRegistryTranslations(locale: Locale, _epoch: number): FlatTranslations {
  return getI18nTranslations(locale);
}
