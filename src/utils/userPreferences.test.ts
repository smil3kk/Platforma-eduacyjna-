import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getTextScaleMultiplier,
  getTextScalePercent,
  resolveInitialTextScale,
  resolveInitialTheme,
  stepTextScale,
} from './userPreferences.ts';

test('resolveInitialTheme honors stored preference over system preference', () => {
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(null, false), 'light');
  assert.equal(resolveInitialTheme('invalid', true), 'dark');
});

test('resolveInitialTextScale validates stored values safely', () => {
  assert.equal(resolveInitialTextScale('lg'), 'lg');
  assert.equal(resolveInitialTextScale('xl'), 'xl');
  assert.equal(resolveInitialTextScale('sm'), 'sm');
  assert.equal(resolveInitialTextScale('unknown'), 'md');
  assert.equal(resolveInitialTextScale(null), 'md');
});

test('stepTextScale increases and decreases within bounds', () => {
  assert.equal(stepTextScale('md', 'increase'), 'lg');
  assert.equal(stepTextScale('lg', 'increase'), 'xl');
  assert.equal(stepTextScale('xl', 'increase'), 'xl');
  assert.equal(stepTextScale('md', 'decrease'), 'sm');
  assert.equal(stepTextScale('sm', 'decrease'), 'sm');
});

test('text scale multipliers and percents are monotonic and accurate', () => {
  assert.equal(getTextScalePercent('sm'), 92);
  assert.equal(getTextScalePercent('md'), 100);
  assert.equal(getTextScalePercent('lg'), 112);
  assert.equal(getTextScalePercent('xl'), 124);
  assert.ok(getTextScaleMultiplier('sm') < getTextScaleMultiplier('md'));
  assert.ok(getTextScaleMultiplier('md') < getTextScaleMultiplier('lg'));
  assert.ok(getTextScaleMultiplier('lg') < getTextScaleMultiplier('xl'));
});
