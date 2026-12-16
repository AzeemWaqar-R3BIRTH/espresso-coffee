// Synchronous branded multi-page PDF generator using jsPDF.
// Zero async/await before doc.save() so iOS Safari and mobile browsers never block downloads.

import { jsPDF } from 'jspdf';
import {
  REX_LOGO_DARK_DATA_URI,
  REX_LOGO_HEIGHT,
  REX_LOGO_LIGHT_DATA_URI,
  REX_LOGO_WIDTH,
} from '../assets/rexLogoDataUri';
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
  formatPkr,
} from '../data/proposalData';

export interface GeneratedPdfInspection {
  doc: jsPDF;
  pageCount: number;
  extractedStrings: string[];
  linkUrls: string[];
  hasEmbeddedLogo: boolean;
}

const FOREST: [number, number, number] = [9, 59, 50];
const IVORY: [number, number, number] = [250, 248, 244];
const STONE: [number, number, number] = [242, 239, 233];
const GOLD: [number, number, number] = [255, 202, 40];
const SAND: [number, number, number] = [229, 198, 160];
const BRONZE: [number, number, number] = [122, 82, 44];
const TERRACOTTA: [number, number, number] = [154, 52, 18];
const RISK_TINT: [number, number, number] = [251, 246, 241];
const BODY_INK: [number, number, number] = [26, 46, 42];
const MUTED_INK: [number, number, number] = [92, 102, 98];

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 18;
const CONTENT_W = PAGE_W - MARGIN * 2;

export function buildProposalPdfDocument(): GeneratedPdfInspection {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const extractedStrings: string[] = [];
  const linkUrls: string[] = [];
  let hasEmbeddedLogo = false;

  const trackText = (text: string) => {
    extractedStrings.push(text);
  };

  const addText = (
    text: string,
    x: number,
    y: number,
    options?: {
      maxWidth?: number;
      align?: 'left' | 'center' | 'right';
      lineHeight?: number;
    }
  ): number => {
    trackText(text);
    const maxW = options?.maxWidth ?? CONTENT_W;
    const lines = doc.splitTextToSize(text, maxW) as string[];
    const lh = options?.lineHeight ?? 5.4;
    lines.forEach((line, idx) => {
      doc.text(line, x, y + idx * lh, { align: options?.align ?? 'left' });
    });
    return y + lines.length * lh;
  };

  const addExternalLink = (label: string, url: string, x: number, y: number, color: [number, number, number]) => {
    trackText(label);
    linkUrls.push(url);
    doc.setTextColor(...color);
    doc.textWithLink(label, x, y, { url });
  };

  const paintLightPageChrome = (chapterLabel: string, pageNum: number, tone: 'stone' | 'ivory') => {
    doc.setFillColor(...(tone === 'stone' ? STONE : IVORY));
    doc.rect(0, 0, PAGE_W, PAGE_H, 'F');

    // Top editorial header bar with embedded transparent Rex Media dark logo
    const logoH = 6.2;
    const logoW = logoH * (REX_LOGO_WIDTH / REX_LOGO_HEIGHT);
    doc.addImage(REX_LOGO_DARK_DATA_URI, 'PNG', MARGIN, 10.5, logoW, logoH);
    hasEmbeddedLogo = true;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...BRONZE);
    doc.text(chapterLabel.toUpperCase(), PAGE_W - MARGIN, 14.8, { align: 'right' });

    doc.setDrawColor(9, 59, 50);
    doc.setLineWidth(0.2);
    doc.line(MARGIN, 19.5, PAGE_W - MARGIN, 19.5);

    // Quiet editorial footer
    doc.line(MARGIN, PAGE_H - 16, PAGE_W - MARGIN, PAGE_H - 16);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED_INK);
    const footerLine = `${AGENCY_CONFIG.name} · ${CLIENT_CONFIG.brandName} Commercial Growth Proposal · ${AGENCY_CONFIG.instagramHandle}`;
    trackText(footerLine);
    doc.text(footerLine, MARGIN, PAGE_H - 11);
    doc.text(`Page ${pageNum}`, PAGE_W - MARGIN, PAGE_H - 11, { align: 'right' });
  };

  // =========================================================================
  // PAGE 1: COVER + CLICKABLE CHAPTER TABLE OF CONTENTS
  // =========================================================================
  doc.setFillColor(...FOREST);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');

  // Subtle architectural framing border
  doc.setDrawColor(...SAND);
  doc.setLineWidth(0.35);
  doc.rect(12, 12, PAGE_W - 24, PAGE_H - 24);

  // Embedded transparent Rex Media light logo
  const coverLogoH = 12;
  const coverLogoW = coverLogoH * (REX_LOGO_WIDTH / REX_LOGO_HEIGHT);
  doc.addImage(REX_LOGO_LIGHT_DATA_URI, 'PNG', MARGIN, 24, coverLogoW, coverLogoH);
  hasEmbeddedLogo = true;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...SAND);
  addText(`PREPARED FOR ${CLIENT_CONFIG.brandName.toUpperCase()} · KARACHI`, MARGIN, 48, { lineHeight: 5 });

  doc.setFont('times', 'bold');
  doc.setFontSize(30);
  doc.setTextColor(...IVORY);
  let cursorY = addText(`${CLIENT_CONFIG.brandName} Commercial Growth Proposal`, MARGIN, 62, {
    maxWidth: CONTENT_W,
    lineHeight: 12.5,
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(...SAND);
  cursorY = addText(
    'Restoring visual prestige, cinema video production, hospitality PR, local map dominance, and measurable branch revenue across all four Karachi locations.',
    MARGIN,
    cursorY + 4,
    { maxWidth: CONTENT_W - 8, lineHeight: 6 }
  );

  // Slim aged gold divider bar
  doc.setFillColor(...GOLD);
  doc.rect(MARGIN, cursorY + 5, 42, 1.2, 'F');

  // Clickable Table of Contents (Pages 2 to 9)
  const chapterPageMap = [2, 3, 4, 5, 6, 7, 8, 9];
  let tocY = cursorY + 18;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...GOLD);
  tocY = addText('CLICKABLE CHAPTER DIRECTORY', MARGIN, tocY, { lineHeight: 5 }) + 3;

  CHAPTER_NAV.forEach((chapter, idx) => {
    const targetPage = chapterPageMap[idx];
    doc.setDrawColor(229, 198, 160);
    doc.setLineWidth(0.15);
    doc.line(MARGIN, tocY - 4.2, PAGE_W - MARGIN, tocY - 4.2);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...GOLD);
    doc.text(chapter.number, MARGIN, tocY + 1);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(...IVORY);
    trackText(chapter.fullTitle);
    doc.text(chapter.fullTitle, MARGIN + 11, tocY + 1);

    doc.setFont('courier', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...SAND);
    doc.text(`P.0${targetPage}`, PAGE_W - MARGIN, tocY + 1, { align: 'right' });

    // Internal clickable PDF jump link
    doc.link(MARGIN, tocY - 3.5, CONTENT_W, 8, { pageNumber: targetPage });
    tocY += 10.5;
  });

  // Agency contact footer block on Cover with clickable external links
  const coverContactY = PAGE_H - 42;
  doc.setDrawColor(...SAND);
  doc.setLineWidth(0.2);
  doc.line(MARGIN, coverContactY - 6, PAGE_W - MARGIN, coverContactY - 6);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...GOLD);
  addText(`${AGENCY_CONFIG.name} · Direct Executive Desk`, MARGIN, coverContactY);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  addExternalLink(AGENCY_CONFIG.email, `mailto:${AGENCY_CONFIG.email}`, MARGIN, coverContactY + 7, IVORY);
  addExternalLink(
    `WhatsApp ${AGENCY_CONFIG.phoneDisplay}`,
    AGENCY_CONFIG.whatsappHref,
    MARGIN + 52,
    coverContactY + 7,
    IVORY
  );
  addExternalLink(
    `Call ${AGENCY_CONFIG.phoneDisplay}`,
    AGENCY_CONFIG.phoneHref,
    MARGIN + 112,
    coverContactY + 7,
    IVORY
  );
  addExternalLink(AGENCY_CONFIG.websiteLabel, AGENCY_CONFIG.websiteUrl, MARGIN, coverContactY + 14, SAND);
  addExternalLink(
    `Instagram ${AGENCY_CONFIG.instagramHandle}`,
    AGENCY_CONFIG.instagramUrl,
    MARGIN + 52,
    coverContactY + 14,
    SAND
  );
  addExternalLink(
    `Client ${CLIENT_CONFIG.instagramHandle}`,
    CLIENT_CONFIG.instagramUrl,
    MARGIN + 112,
    coverContactY + 14,
    SAND
  );

  // =========================================================================
  // PAGE 2: CHAPTER 01 · THE URGENT WAKE UP (ZERO PRICING)
  // =========================================================================
  doc.addPage();
  paintLightPageChrome(CHAPTER_01.eyebrow, 2, 'stone');
  let y = 30;

  doc.setFont('times', 'bold');
  doc.setFontSize(17.5);
  doc.setTextColor(...FOREST);
  y = addText(CHAPTER_01.headline, MARGIN, y, { lineHeight: 7.4 }) + 2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...BODY_INK);
  y = addText(CHAPTER_01.deck, MARGIN, y, { lineHeight: 5 }) + 4;

  // Verified 4 Karachi Branches card
  doc.setFillColor(...IVORY);
  doc.setDrawColor(9, 59, 50);
  doc.setLineWidth(0.2);
  doc.rect(MARGIN, y, CONTENT_W, 42, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...BRONZE);
  addText('VERIFIED CLIENT FOOTPRINT · ALL 4 KARACHI BRANCHES', MARGIN + 4, y + 6);

  let bY = y + 12;
  CLIENT_CONFIG.branches.forEach((branch) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...FOREST);
    trackText(`${branch.name} (${branch.area}) · ${branch.hours}`);
    doc.text(`${branch.name} (${branch.area}) · ${branch.hours}`, MARGIN + 4, bY);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    addExternalLink('Open Google Maps', branch.mapsUrl, PAGE_W - MARGIN - 4 - 28, bY, BRONZE);
    bY += 7;
  });
  y += 48;

  // What Waiting Costs You Every Day
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...TERRACOTTA);
  y = addText(CHAPTER_01.waitingCostsTitle, MARGIN, y, { lineHeight: 5.5 }) + 2;

  CHAPTER_01.waitingCosts.forEach((item) => {
    doc.setFillColor(...RISK_TINT);
    doc.rect(MARGIN, y - 3.5, CONTENT_W, 15.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...TERRACOTTA);
    addText(`${item.index} · ${item.title}`, MARGIN + 3, y + 0.5, { maxWidth: CONTENT_W - 6, lineHeight: 4.5 });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...BODY_INK);
    addText(item.summary, MARGIN + 3, y + 5.5, { maxWidth: CONTENT_W - 6, lineHeight: 4 });
    y += 17.5;
  });

  y += 3;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...FOREST);
  y = addText(CHAPTER_01.immediateGainsTitle, MARGIN, y, { lineHeight: 5.5 }) + 2;

  CHAPTER_01.immediateGains.forEach((item) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...FOREST);
    y = addText(`${item.index} · ${item.title}`, MARGIN, y, { lineHeight: 4.4 });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.1);
    doc.setTextColor(...MUTED_INK);
    y = addText(item.summary, MARGIN, y, { lineHeight: 3.9 }) + 2;
  });

  // =========================================================================
  // PAGE 3: CHAPTER 02 · BRAND AUDIT & THE REVENUE LEAK
  // =========================================================================
  doc.addPage();
  paintLightPageChrome(CHAPTER_02.eyebrow, 3, 'ivory');
  y = 30;

  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...FOREST);
  y = addText(CHAPTER_02.title, MARGIN, y, { lineHeight: 7.5 }) + 2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...BODY_INK);
  y = addText(CHAPTER_02.subtitle, MARGIN, y, { lineHeight: 5 }) + 6;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...FOREST);
  y = addText(CHAPTER_02.strengthsTitle, MARGIN, y, { lineHeight: 6 }) + 2;

  CHAPTER_02.strengths.forEach((item) => {
    doc.setFillColor(...STONE);
    doc.rect(MARGIN, y - 3.5, CONTENT_W, 20, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...FOREST);
    addText(`${item.index} · ${item.title}`, MARGIN + 4, y + 1, { maxWidth: CONTENT_W - 8, lineHeight: 4.8 });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...BODY_INK);
    addText(item.detail, MARGIN + 4, y + 7, { maxWidth: CONTENT_W - 8, lineHeight: 4.2 });
    y += 23;
  });

  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...TERRACOTTA);
  y = addText(CHAPTER_02.leaksTitle, MARGIN, y, { lineHeight: 6 }) + 2;

  CHAPTER_02.leaks.forEach((item) => {
    doc.setFillColor(...RISK_TINT);
    doc.rect(MARGIN, y - 3.5, CONTENT_W, 20, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...TERRACOTTA);
    addText(`${item.index} · ${item.title}`, MARGIN + 4, y + 1, { maxWidth: CONTENT_W - 8, lineHeight: 4.8 });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...BODY_INK);
    addText(item.detail, MARGIN + 4, y + 7, { maxWidth: CONTENT_W - 8, lineHeight: 4.2 });
    y += 23;
  });

  // =========================================================================
  // PAGE 4: CHAPTER 03 · THE COMPETITIVE LANDSCAPE (5 RIVALS)
  // =========================================================================
  doc.addPage();
  paintLightPageChrome(CHAPTER_03.eyebrow, 4, 'stone');
  y = 30;

  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...FOREST);
  y = addText(CHAPTER_03.title, MARGIN, y, { lineHeight: 7.5 }) + 2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...BODY_INK);
  y = addText(CHAPTER_03.subtitle, MARGIN, y, { lineHeight: 5 }) + 6;

  CHAPTER_03.competitors.forEach((rival, idx) => {
    doc.setFillColor(...IVORY);
    doc.setDrawColor(9, 59, 50);
    doc.setLineWidth(0.18);
    doc.rect(MARGIN, y - 3, CONTENT_W, 40, 'FD');

    doc.setFont('times', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(...FOREST);
    addText(`0${idx + 1} · ${rival.name}`, MARGIN + 4, y + 2, { maxWidth: CONTENT_W - 8 });

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.2);
    doc.setTextColor(...BRONZE);
    addText(`Positioning: ${rival.positioning}`, MARGIN + 4, y + 8, { maxWidth: CONTENT_W - 8, lineHeight: 4 });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.3);
    doc.setTextColor(...TERRACOTTA);
    addText(`Why They Steal Orders: ${rival.whyTheySteal}`, MARGIN + 4, y + 17.5, {
      maxWidth: CONTENT_W - 8,
      lineHeight: 4,
    });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.3);
    doc.setTextColor(...FOREST);
    addText(`Espresso Counter Strategy: ${rival.counterStrategy}`, MARGIN + 4, y + 27.5, {
      maxWidth: CONTENT_W - 8,
      lineHeight: 4,
    });

    y += 44;
  });

  // =========================================================================
  // PAGE 5: CHAPTER 04 · CORE GROWTH ARCHITECTURE (NO PRICING HERE)
  // =========================================================================
  doc.addPage();
  paintLightPageChrome(CHAPTER_04.eyebrow, 5, 'ivory');
  y = 30;

  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...FOREST);
  y = addText(CHAPTER_04.title, MARGIN, y, { lineHeight: 7.5 }) + 2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  doc.setTextColor(...BODY_INK);
  y = addText(CHAPTER_04.subtitle, MARGIN, y, { lineHeight: 4.8 }) + 5;

  CORE_SERVICES.forEach((service) => {
    doc.setFillColor(...STONE);
    doc.rect(MARGIN, y - 3, CONTENT_W, 25.5, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...FOREST);
    addText(`${service.index} · ${service.title}`, MARGIN + 4, y + 1.5, { maxWidth: CONTENT_W - 60 });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...BRONZE);
    doc.text(service.classification.toUpperCase(), PAGE_W - MARGIN - 4, y + 1.5, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...BODY_INK);
    addText(`Problem Solved: ${service.problemSolved}`, MARGIN + 4, y + 7, {
      maxWidth: CONTENT_W - 8,
      lineHeight: 3.8,
    });
    doc.setTextColor(...MUTED_INK);
    addText(`Commercial Outcome: ${service.commercialOutcome}`, MARGIN + 4, y + 16, {
      maxWidth: CONTENT_W - 8,
      lineHeight: 3.8,
    });

    y += 28;
  });

  // =========================================================================
  // PAGE 6: CHAPTER 05 · SEARCH, REVIEWS & DIRECT WEBSITE CONVERSION
  // =========================================================================
  doc.addPage();
  paintLightPageChrome(CHAPTER_05.eyebrow, 6, 'stone');
  y = 30;

  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...FOREST);
  y = addText(CHAPTER_05.title, MARGIN, y, { lineHeight: 7.5 }) + 2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...BODY_INK);
  y = addText(CHAPTER_05.subtitle, MARGIN, y, { lineHeight: 5 }) + 6;

  CHAPTER_05.pillars.forEach((pillar) => {
    doc.setFillColor(...IVORY);
    doc.setDrawColor(9, 59, 50);
    doc.setLineWidth(0.18);
    doc.rect(MARGIN, y - 3, CONTENT_W, 64, 'FD');

    doc.setFont('times', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(...FOREST);
    addText(`${pillar.index} · ${pillar.title}`, MARGIN + 5, y + 4, { maxWidth: CONTENT_W - 10 });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...BRONZE);
    addText(pillar.subtitle, MARGIN + 5, y + 10.5, { maxWidth: CONTENT_W - 10 });

    let py = y + 18;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.7);
    doc.setTextColor(...BODY_INK);
    pillar.points.forEach((pt) => {
      py = addText(`· ${pt}`, MARGIN + 5, py, { maxWidth: CONTENT_W - 10, lineHeight: 4.5 }) + 2;
    });

    y += 70;
  });

  // =========================================================================
  // PAGE 7: CHAPTER 06 · LOCAL BUZZ, CAMPAIGNS & REPEAT LOYALTY
  // =========================================================================
  doc.addPage();
  paintLightPageChrome(CHAPTER_06.eyebrow, 7, 'ivory');
  y = 30;

  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...FOREST);
  y = addText(CHAPTER_06.title, MARGIN, y, { lineHeight: 7.5 }) + 2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...BODY_INK);
  y = addText(CHAPTER_06.subtitle, MARGIN, y, { lineHeight: 5 }) + 6;

  CHAPTER_06.pillars.forEach((pillar) => {
    doc.setFillColor(...STONE);
    doc.rect(MARGIN, y - 3, CONTENT_W, 33, 'F');

    doc.setFont('times', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...FOREST);
    addText(`${pillar.index} · ${pillar.title}`, MARGIN + 4, y + 3, { maxWidth: CONTENT_W - 8 });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    doc.setTextColor(...BODY_INK);
    addText(pillar.summary, MARGIN + 4, y + 10, { maxWidth: CONTENT_W - 8, lineHeight: 4.3 });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.3);
    doc.setTextColor(...BRONZE);
    addText(`Outcome: ${pillar.outcome}`, MARGIN + 4, y + 24.5, { maxWidth: CONTENT_W - 8 });

    y += 37;
  });

  y += 4;
  doc.setFont('times', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(...FOREST);
  y = addText(CHAPTER_06.funnelTitle, MARGIN, y, { lineHeight: 6 }) + 4;

  CHAPTER_06.funnelStages.forEach((stage) => {
    doc.setFillColor(...FOREST);
    doc.rect(MARGIN, y - 3, CONTENT_W, 20, 'F');

    doc.setFont('courier', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...GOLD);
    addText(`${stage.step} · ${stage.label.toUpperCase()}`, MARGIN + 4, y + 2.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...SAND);
    doc.text(stage.channel, PAGE_W - MARGIN - 4, y + 2.5, { align: 'right' });
    trackText(stage.channel);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(...IVORY);
    addText(stage.objective, MARGIN + 4, y + 9, { maxWidth: CONTENT_W - 8, lineHeight: 4.2 });

    y += 23;
  });

  // =========================================================================
  // PAGE 8: CHAPTER 07 · 6 MONTH ROADMAP & 3 PILLAR ACCOUNTABILITY
  // =========================================================================
  doc.addPage();
  paintLightPageChrome(CHAPTER_07.eyebrow, 8, 'stone');
  y = 30;

  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...FOREST);
  y = addText(CHAPTER_07.title, MARGIN, y, { lineHeight: 7.5 }) + 2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...BODY_INK);
  y = addText(CHAPTER_07.subtitle, MARGIN, y, { lineHeight: 5 }) + 6;

  CHAPTER_07.phases.forEach((phase) => {
    doc.setFillColor(...IVORY);
    doc.setDrawColor(9, 59, 50);
    doc.setLineWidth(0.18);
    doc.rect(MARGIN, y - 3, CONTENT_W, 44, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...BRONZE);
    addText(`${phase.phase} · ${phase.timeframe}`, MARGIN + 4, y + 2.5);

    doc.setFont('times', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...FOREST);
    addText(phase.title, MARGIN + 4, y + 8.5, { maxWidth: CONTENT_W - 8 });

    let my = y + 14.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.1);
    doc.setTextColor(...BODY_INK);
    phase.milestones.forEach((m) => {
      my = addText(`· ${m}`, MARGIN + 4, my, { maxWidth: CONTENT_W - 8, lineHeight: 3.9 }) + 1;
    });

    y += 48;
  });

  y += 3;
  doc.setFont('times', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(...FOREST);
  y = addText(CHAPTER_07.accountabilityTitle, MARGIN, y, { lineHeight: 6 }) + 3;

  CHAPTER_07.accountabilityPillars.forEach((pillar) => {
    doc.setFillColor(...IVORY);
    doc.rect(MARGIN, y - 3, CONTENT_W, 21, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...FOREST);
    addText(`${pillar.index} · ${pillar.title}`, MARGIN + 4, y + 1.5);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...BRONZE);
    addText(pillar.metricFocus, MARGIN + 4, y + 6.5, { maxWidth: CONTENT_W - 8 });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...BODY_INK);
    addText(pillar.description, MARGIN + 4, y + 11.5, { maxWidth: CONTENT_W - 8, lineHeight: 3.8 });
    y += 23.5;
  });

  // =========================================================================
  // PAGE 9: CHAPTER 08 · INVESTMENT, SINGLE COLUMN DELIVERABLES & ORDER
  // (THE ONLY CHAPTER SHOWING PRICING)
  // =========================================================================
  doc.addPage();
  paintLightPageChrome(CHAPTER_08.eyebrow, 9, 'ivory');
  y = 28;

  // Dark #093B32 Confirmed Retainer Banner
  doc.setFillColor(...FOREST);
  doc.rect(MARGIN, y - 4, CONTENT_W, 34, 'F');
  doc.addImage(REX_LOGO_LIGHT_DATA_URI, 'PNG', PAGE_W - MARGIN - 28, y - 1, 24, 24 * (REX_LOGO_HEIGHT / REX_LOGO_WIDTH));

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...SAND);
  addText('CONFIRMED MONTHLY COMMERCIAL RETAINER', MARGIN + 5, y + 2);

  doc.setFont('courier', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...GOLD);
  addText(`${CHAPTER_08.formattedTotal} / Month`, MARGIN + 5, y + 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...IVORY);
  addText(CHAPTER_08.retainerNote, MARGIN + 5, y + 21, { maxWidth: CONTENT_W - 10, lineHeight: 4 });

  y += 38;

  // Mandatory Single-Column Deliverables List (01..08 stacked vertically)
  doc.setFont('times', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...FOREST);
  y = addText('Monthly Itemized Deliverables (Single Column Breakdown)', MARGIN, y, { lineHeight: 5.5 }) + 2;

  CORE_SERVICES.forEach((service) => {
    doc.setFillColor(...STONE);
    doc.rect(MARGIN, y - 3, CONTENT_W, 13.5, 'F');

    doc.setFont('courier', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...BRONZE);
    doc.text(service.index, MARGIN + 3, y + 1.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...FOREST);
    addText(service.title, MARGIN + 11, y + 1.5, { maxWidth: CONTENT_W - 44 });

    doc.setFont('courier', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...FOREST);
    const priceLabel = formatPkr(service.monthlyPricePkr);
    trackText(priceLabel);
    doc.text(priceLabel, PAGE_W - MARGIN - 3, y + 1.5, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...MUTED_INK);
    addText(service.deliverableSummary, MARGIN + 11, y + 6.5, { maxWidth: CONTENT_W - 16, lineHeight: 3.6 });

    y += 15;
  });

  y += 3;

  // Optional Add Ons
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...BRONZE);
  y = addText(CHAPTER_08.optionalAddonsTitle, MARGIN, y, { lineHeight: 4.5 }) + 1;

  CHAPTER_08.optionalAddons.forEach((addon) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...FOREST);
    y = addText(`${addon.index} · ${addon.title} (${addon.pricingNote})`, MARGIN, y, { lineHeight: 4.2 });
  });

  y += 4;
  // Direct Executive Booking Box with clickable links
  doc.setFillColor(...FOREST);
  doc.rect(MARGIN, y - 3, CONTENT_W, 34, 'F');

  doc.setFont('times', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(...GOLD);
  addText(CHAPTER_08.bookingSummaryTitle, MARGIN + 5, y + 3);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.3);
  doc.setTextColor(...IVORY);
  addText(CHAPTER_08.bookingSummaryBody, MARGIN + 5, y + 9.5, { maxWidth: CONTENT_W - 10, lineHeight: 4 });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  addExternalLink(`Email ${AGENCY_CONFIG.email}`, `mailto:${AGENCY_CONFIG.email}`, MARGIN + 5, y + 24, GOLD);
  addExternalLink(`WhatsApp ${AGENCY_CONFIG.phoneDisplay}`, AGENCY_CONFIG.whatsappHref, MARGIN + 58, y + 24, GOLD);
  addExternalLink(`Call ${AGENCY_CONFIG.phoneDisplay}`, AGENCY_CONFIG.phoneHref, MARGIN + 116, y + 24, GOLD);

  return {
    doc,
    pageCount: doc.getNumberOfPages(),
    extractedStrings,
    linkUrls,
    hasEmbeddedLogo,
  };
}

/**
 * Synchronous PDF download trigger. Called directly inside button onClick with zero async/await.
 */
export function downloadProposalPdf(): void {
  const { doc } = buildProposalPdfDocument();
  doc.save('Rex_Media_Espresso_Commercial_Growth_Proposal.pdf');
}
