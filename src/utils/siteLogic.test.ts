import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsappUrl,
  filterMediaItems,
  formatDirectionsUrl,
  isSafeUrl,
  isValidEmail,
  prioritizeAuthenticMedia,
  resolvePublicContactPhone,
  slugify,
  validateEnquiryPayload,
} from './siteLogic';

test('slugify formats category and project titles cleanly', () => {
  assert.equal(slugify('Water and Infrastructure'), 'water-and-infrastructure');
  assert.equal(slugify('  Madina France — School! '), 'madina-france-school');
});

test('buildWhatsappUrl strips non-digits and safely omits short numbers', () => {
  assert.equal(buildWhatsappUrl('+221 77 000 0000'), 'https://wa.me/221770000000');
  assert.equal(
    buildWhatsappUrl('+221 77 000 0000', 'Hello Madina France'),
    'https://wa.me/221770000000?text=Hello%20Madina%20France'
  );
  assert.equal(buildWhatsappUrl('123'), null);
});

test('resolvePublicContactPhone keeps private phone hidden unless explicitly enabled', () => {
  const hidden = resolvePublicContactPhone({
    publicPhone: '',
    publicWhatsappEnabled: false,
    privateOwnerPhone: '+221 77 111 2222',
  });
  assert.equal(hidden.displayPhone, null);
  assert.equal(hidden.whatsappUrl, null);

  const phoneOnly = resolvePublicContactPhone({
    publicPhone: '+221 77 000 0000',
    publicWhatsappEnabled: false,
  });
  assert.equal(phoneOnly.displayPhone, '+221 77 000 0000');
  assert.equal(phoneOnly.whatsappUrl, null);

  const enabled = resolvePublicContactPhone({
    publicPhone: '+221 77 000 0000',
    publicWhatsappEnabled: true,
  });
  assert.equal(enabled.displayPhone, '+221 77 000 0000');
  assert.ok(enabled.whatsappUrl?.startsWith('https://wa.me/221770000000'));
});

test('filterMediaItems and prioritizeAuthenticMedia behave deterministically', () => {
  const items = [
    { id: 1, categorySlug: 'education', mediaType: 'photo', isConceptual: true },
    { id: 2, categorySlug: 'education', mediaType: 'photo', isConceptual: false },
    { id: 3, categorySlug: 'village-life', mediaType: 'video', isConceptual: false },
  ];
  const eduPhotos = filterMediaItems(items, 'education', 'photo');
  assert.equal(eduPhotos.length, 2);
  const prioritized = prioritizeAuthenticMedia(eduPhotos);
  assert.equal(prioritized[0].id, 2);
  assert.equal(prioritized[1].id, 1);

  const videos = filterMediaItems(items, 'all', 'video');
  assert.equal(videos.length, 1);
  assert.equal(videos[0].id, 3);
});

test('validateEnquiryPayload catches missing or invalid fields', () => {
  const invalid = validateEnquiryPayload({
    fullName: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateEnquiryPayload({
    fullName: 'Amina Diallo',
    email: 'amina@example.org',
    subject: 'Clean Water Partnership',
    message: 'We would like to discuss supporting the proposed borehole project.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('isValidEmail, isSafeUrl, and formatDirectionsUrl reject unsafe inputs', () => {
  assert.equal(isValidEmail('contact@example.com'), true);
  assert.equal(isValidEmail('bad@'), false);
  assert.equal(isSafeUrl('/uploads/photo.jpg'), true);
  assert.equal(isSafeUrl('https://maps.app.goo.gl/HuahYxHjYx55d56N9'), true);
  assert.equal(isSafeUrl('https://maps.app.goo.gl/Fo1GLqZvBxU4yRjs5'), true);
  assert.equal(isSafeUrl('javascript:alert(1)'), false);
  assert.equal(isSafeUrl('//evil.example/x'), false);
  assert.equal(
    formatDirectionsUrl(13.3225888, -15.755231),
    'https://www.google.com/maps/dir/?api=1&destination=13.3225888%2C-15.755231'
  );
});
