'use client';

import { type FlatTranslations, flattenTranslations, type Locale, type Translations } from '@videojs/core/i18n';
import { useMemo } from 'react';

import { getRegistryTranslations, useRegistryEpoch } from './use-registry-epoch';

export function useMergedTranslations(
  resolvedLocale: Locale,
  lazyLayer: Partial<FlatTranslations>,
  translationsProp?: Partial<Translations>
): FlatTranslations {
  const registryEpoch = useRegistryEpoch();

  return useMemo(() => {
    const registryLayer = getRegistryTranslations(resolvedLocale, registryEpoch);

    return {
      ...lazyLayer,
      ...registryLayer,
      ...flattenTranslations(translationsProp ?? {}),
    } as FlatTranslations;
  }, [resolvedLocale, lazyLayer, translationsProp, registryEpoch]);
}
