import test from 'node:test';
import assert from 'node:assert/strict';
import { buildProposalPdfDocument } from './pdfGenerator';
import { CHAPTER_01, CHAPTER_08 } from '../data/proposalData';
import { findForbiddenDashes } from './textSanitizer';

test('synchronous branded PDF builds 9 balanced pages with embedded logo, synced hook, pricing, and clickable links', () => {
  const result = buildProposalPdfDocument();

  assert.equal(result.pageCount, 9, 'Expected Cover/TOC + 8 chapter pages');
  assert.equal(result.hasEmbeddedLogo, true, 'Expected embedded transparent Rex Media logo');

  const combinedText = result.extractedStrings.join('\n');
  assert.ok(combinedText.includes(CHAPTER_01.headline), 'PDF must include exact Chapter 01 hook');
  assert.ok(combinedText.includes(CHAPTER_08.formattedTotal), 'PDF must include exact Chapter 08 total');
  assert.ok(combinedText.includes('@rexmedia.ae'), 'PDF must include @rexmedia.ae handle');
  assert.ok(combinedText.includes('@espressopk'), 'PDF must include @espressopk handle');

  // Verify clickable external links exist
  assert.ok(result.linkUrls.includes('mailto:contact@rexmedia.ae'));
  assert.ok(result.linkUrls.includes('https://wa.me/923102908090'));
  assert.ok(result.linkUrls.includes('tel:+923102908090'));
  assert.ok(result.linkUrls.includes('https://www.rexmedia.ae'));
  assert.ok(result.linkUrls.includes('https://www.instagram.com/rexmedia.ae'));
  assert.ok(result.linkUrls.some((url) => url.includes('google.com/maps')));

  // Verify zero forbidden hyphens or dashes in all PDF text
  for (const str of result.extractedStrings) {
    assert.deepEqual(findForbiddenDashes(str), [], `Forbidden dash in PDF string: ${str}`);
  }
});
