import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('the privacy policy exists and the main page links to it', () => {
  assert.match(read('privacy.html'), /<h1>Privacy policy<\/h1>/);
  assert.match(read('index.html'), /href="\/privacy\.html"/);
  assert.match(read('sitemap.xml'), /privacy\.html/);
});

test('AI scene matching asks before sending anything to Claude', () => {
  const app = read('app.js');
  assert.match(app, /proReady\(\) && aiAllowed\(\)\) \{ startAiVibe/);
  assert.match(app, /window\.confirm\(AI_NOTICE\)/);
  assert.match(read('privacy.html'), /Anthropic's Claude AI/);
});
