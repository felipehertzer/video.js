import { act, cleanup, render, screen } from '@testing-library/react';
import { registerI18n, resetI18nRegistry } from '@videojs/core/i18n';
import type { ReactElement } from 'react';
import { afterEach, describe, expect, it } from 'vite-plus/test';

import { useTranslator } from '../context';

describe('useTranslator', () => {
  afterEach(() => {
    cleanup();
    resetI18nRegistry();
  });

  it('uses an English pack registered after mount without a provider', () => {
    function Probe(): ReactElement {
      const t = useTranslator();

      return <span data-testid="label">{t('Play')}</span>;
    }

    render(<Probe />);

    expect(screen.getByTestId('label').textContent).toBe('Play');

    act(() => registerI18n('en', { Play: 'Start' }));

    expect(screen.getByTestId('label').textContent).toBe('Start');
  });
});
