import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  AGENCY_CONFIG,
  CHAPTER_01,
  CHAPTER_02,
  CHAPTER_03,
  CHAPTER_04,
  CHAPTER_05,
  CHAPTER_06,
  CHAPTER_07,
  CHAPTER_08,
  CHAPTER_NAV,
  CLIENT_CONFIG,
  CORE_SERVICES,
} from '../data/proposalData';
import {
  auditObjectForForbiddenDashes,
  findForbiddenDashes,
  hasPricingTokens,
} from './textSanitizer';
import {
  BRANCH_FOCUS_OPTIONS,
  SCOPE_OPTIONS,
  buildContactActionUrls,
} from './contactTemplates';

test('proposal structural integrity: 8 chapters, 5 rivals, 8 services summing to Chapter 08 total', () => {
  assert.equal(CHAPTER_NAV.length, 8);
  assert.equal(CHAPTER_03.competitors.length, 5);
  assert.equal(CORE_SERVICES.length, 8);
  assert.equal(CLIENT_CONFIG.branches.length, 4);

  const serviceSum = CORE_SERVICES.reduce((acc, s) => acc + s.monthlyPricePkr, 0);
  assert.equal(serviceSum, CHAPTER_08.totalMonthlyPkr);
  assert.equal(CHAPTER_08.formattedTotal, 'PKR 700,000');
});

test('exact Rex Media agency contact, @rexmedia.ae handle, Espresso @espressopk, and CNAME subdomain', () => {
  assert.equal(AGENCY_CONFIG.name, 'Rex Media');
  assert.equal(AGENCY_CONFIG.email, 'contact@rexmedia.ae');
  assert.equal(AGENCY_CONFIG.phoneDisplay, '+923102908090');
  assert.equal(AGENCY_CONFIG.phoneHref, 'tel:+923102908090');
  assert.equal(AGENCY_CONFIG.whatsappHref, 'https://wa.me/923102908090');
  assert.equal(AGENCY_CONFIG.websiteUrl, 'https://www.rexmedia.ae');
  assert.equal(AGENCY_CONFIG.instagramHandle, '@rexmedia.ae');
  assert.equal(CLIENT_CONFIG.brandName, 'Espresso');
  assert.equal(CLIENT_CONFIG.instagramHandle, '@espressopk');
  assert.ok(CLIENT_CONFIG.instagramUrl.includes('https://www.instagram.com/espressopk'));

  const cnamePath = path.resolve(process.cwd(), 'public/CNAME');
  const cnameContent = fs.readFileSync(cnamePath, 'utf8').trim();
  assert.equal(cnameContent, CLIENT_CONFIG.subdomain);
  assert.equal(cnameContent, 'espresso.rexmedia.ae');
});

test('ZERO pricing tokens appear anywhere in Chapters 01 to 07', () => {
  const prePricingPayload = JSON.stringify({
    CHAPTER_01,
    CHAPTER_02,
    CHAPTER_03,
    CHAPTER_04,
    CHAPTER_05,
    CHAPTER_06,
    CHAPTER_07,
    servicesWithoutPrice: CORE_SERVICES.map(({ monthlyPricePkr: _ignored, ...rest }) => rest),
  });
  assert.equal(hasPricingTokens(prePricingPayload), false);
});

test('strict zero-hyphen and zero-dash rule holds across all proposal data, HTML meta, metadata.json, and templates', () => {
  const dataViolations = auditObjectForForbiddenDashes({
    AGENCY_CONFIG,
    CLIENT_CONFIG,
    CHAPTER_NAV,
    CHAPTER_01,
    CHAPTER_02,
    CHAPTER_03,
    CHAPTER_04,
    CHAPTER_05,
    CHAPTER_06,
    CHAPTER_07,
    CHAPTER_08,
    CORE_SERVICES,
    SCOPE_OPTIONS,
    BRANCH_FOCUS_OPTIONS,
  });
  assert.deepEqual(dataViolations, []);

  // Check index.html <title> and meta descriptions
  const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  assert.ok(titleMatch, 'index.html must contain <title>');
  assert.deepEqual(findForbiddenDashes(titleMatch[1]), []);

  const metaDescMatches = Array.from(
    html.matchAll(/content="([^"]+)"/g)
  )
    .map((m) => m[1])
    .filter((val) => !val.startsWith('http') && !val.startsWith('width=') && val !== 'summary_large_image' && val !== 'website');

  for (const metaText of metaDescMatches) {
    assert.deepEqual(findForbiddenDashes(metaText), [], `Dash found in meta content: ${metaText}`);
  }

  // Check metadata.json
  const metadata = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'metadata.json'), 'utf8'));
  assert.deepEqual(findForbiddenDashes(metadata.name), []);
  assert.deepEqual(findForbiddenDashes(metadata.description), []);

  // Check WhatsApp and Email contact templates
  const actions = buildContactActionUrls({
    scope: SCOPE_OPTIONS[0],
    branchFocus: BRANCH_FOCUS_OPTIONS[0],
    contactName: 'Tariq Ali',
    contactPhone: '+92 300 1234567',
    notes: 'Ready for Shahbaz and Phase 8 kickoff',
  });
  assert.deepEqual(findForbiddenDashes(actions.subject), []);
  assert.deepEqual(findForbiddenDashes(actions.body), []);
  assert.ok(actions.whatsappUrl.startsWith('https://wa.me/923102908090?text='));
  assert.ok(actions.mailtoUrl.startsWith('mailto:contact@rexmedia.ae?'));
});
