import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('the music-for-video guide exists and search engines and AI assistants can find it', () => {
  const page = read('guides/music-for-video-mood.html');
  assert.match(page, /<h1>How to pick music that matches your video's mood<\/h1>/);
  assert.match(page, /rel="canonical" href="https:\/\/vibesong\.vercel\.app\/guides\/music-for-video-mood\.html"/);
  assert.match(page, /href="\/style\.css"/);
  assert.match(read('sitemap.xml'), /guides\/music-for-video-mood\.html/);
  assert.match(read('llms.txt'), /guides\/music-for-video-mood\.html/);
});

test('the home page links to the guide, and visits to the guide are counted', () => {
  assert.match(read('index.html'), /href="\/guides\/music-for-video-mood\.html"/);
  assert.match(read('guides/music-for-video-mood.html'), /src="\/_vercel\/insights\/script\.js"/);
});
