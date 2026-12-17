import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  extractYouTubeId,
  filterAndOrderProjects,
  getYouTubeThumbnailUrls,
  validateContactForm,
  type PortfolioFilterItem,
} from './portfolioLogic';
import { ANCHORING_SHOWCASE, VIDEO_EDITING_SHOWCASE } from '../data/portfolioData';

test('extractYouTubeId parses youtu.be and standard YouTube URLs', () => {
  assert.equal(extractYouTubeId(ANCHORING_SHOWCASE.url), 'voAq6hX-QLA');
  assert.equal(extractYouTubeId(VIDEO_EDITING_SHOWCASE.url), 'r8_QoNtuj8U');
  assert.equal(extractYouTubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(extractYouTubeId('not-a-url'), null);
});

test('getYouTubeThumbnailUrls returns privacy-enhanced embed without autoplay', () => {
  const urls = getYouTubeThumbnailUrls('voAq6hX-QLA');
  assert.equal(urls.primary, 'https://img.youtube.com/vi/voAq6hX-QLA/maxresdefault.jpg');
  assert.equal(urls.fallback, 'https://img.youtube.com/vi/voAq6hX-QLA/hqdefault.jpg');
  assert.ok(urls.embed.includes('youtube-nocookie.com/embed/voAq6hX-QLA'));
  assert.ok(!urls.embed.includes('autoplay=1'));
});

test('filterAndOrderProjects keeps India News first and The Social Scoop last in All Work', () => {
  const items: PortfolioFilterItem[] = [
    { id: 'social-scoop', priority: 100, categories: ['Personal Projects'] },
    { id: 'anchoring', priority: 20, categories: ['Anchoring'] },
    { id: 'india-news-1', priority: 1, categories: ['India News', 'Social Media'] },
    { id: 'video-editing', priority: 30, categories: ['Video Editing'] },
  ];

  const all = filterAndOrderProjects(items, 'All Work');
  assert.deepEqual(
    all.map((i) => i.id),
    ['india-news-1', 'anchoring', 'video-editing', 'social-scoop']
  );

  const indiaOnly = filterAndOrderProjects(items, 'India News');
  assert.deepEqual(
    indiaOnly.map((i) => i.id),
    ['india-news-1']
  );

  const personalOnly = filterAndOrderProjects(items, 'Personal Projects');
  assert.deepEqual(
    personalOnly.map((i) => i.id),
    ['social-scoop']
  );
});

test('validateContactForm rejects empty or invalid inputs and accepts valid submissions', () => {
  const emptyResult = validateContactForm({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.fullName);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.subject);
  assert.ok(emptyResult.errors.message);

  const invalidEmail = validateContactForm({
    fullName: 'Aarav Sharma',
    email: 'invalid-email',
    subject: 'Anchor Opportunity',
    message: 'We would love to connect regarding a newsroom opportunity.',
  });
  assert.equal(invalidEmail.isValid, false);
  assert.ok(invalidEmail.errors.email);

  const valid = validateContactForm({
    fullName: 'Aarav Sharma',
    email: 'aarav@example.com',
    subject: 'Collaboration Inquiry',
    message: 'Hello Sunil, I saw your work at India News and would like to connect.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoHref encodes recipient, subject, and sender details cleanly', () => {
  const href = buildMailtoHref(
    {
      fullName: 'Aarav Sharma',
      email: 'aarav@example.com',
      subject: 'Newsroom Inquiry',
      message: 'Let us discuss an upcoming broadcast opportunity.',
    },
    'sunilverma012002@gmail.com'
  );
  assert.ok(href.startsWith('mailto:sunilverma012002@gmail.com?'));
  assert.ok(href.includes('subject=Newsroom%20Inquiry'));
  assert.ok(href.includes('Aarav%20Sharma'));
});
