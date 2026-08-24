import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ThemeProvider } from '../theme/ThemeProvider';

describe('theme panel shell', () => {
  it('keeps a constant corner radius while library radius settings change', () => {
    const css = readFileSync(
      join(process.cwd(), 'src/playground/themepanel.css'),
      'utf8',
    );
    const panelRule = css.match(/\.tp\s*\{[^}]+\}/)?.[0] ?? '';
    expect(panelRule).toContain('border-radius: 20px');
    expect(panelRule).not.toMatch(/border-radius:\s*var\(--ev-radius/);
  });

  it('keys theme state by the per-library storage key', () => {
    const volt = ThemeProvider({
      storageKey: 'prism-ui-theme:volt',
      children: null,
    });
    const atlas = ThemeProvider({
      storageKey: 'prism-ui-theme:atlas-web',
      children: null,
    });

    expect(volt.key).toBe('prism-ui-theme:volt');
    expect(atlas.key).toBe('prism-ui-theme:atlas-web');
  });
});
