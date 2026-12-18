import { describe, expect, it, vi } from 'vitest';
vi.mock('@tauri-apps/api/core', () => ({ invoke: vi.fn(async () => undefined) }));
import { tr, setUiLanguage, localizeError } from '../i18n';

describe('Chinese localization', () => {
  it('translates UI labels and safely interpolates values', () => {
    setUiLanguage('zh-CN');
    expect(tr('Profiles')).toBe('配置列表');
    expect(tr('Presets ({count} selected)', { count: 3 })).toBe('预设（已选择 3 项）');
    expect(tr('unknown')).toBe('unknown');
    expect(localizeError('Profile not found: test')).toBe('找不到配置：test');
  });
  it('allows switching to English without changing data', () => {
    setUiLanguage('en-US');
    expect(tr('Profiles')).toBe('Profiles');
    expect(tr('{name} Copy', { name: 'Google A' })).toBe('Google A Copy');
    setUiLanguage('zh-CN');
  });
});
