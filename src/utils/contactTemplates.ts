// Zero-hyphen / zero-dash contact message & multi-client email/WhatsApp URL builder.

import { AGENCY_CONFIG, CHAPTER_08, CLIENT_CONFIG } from '../data/proposalData';

export interface BookingDraft {
  scope: string;
  branchFocus: string;
  contactName: string;
  contactPhone: string;
  notes: string;
}

export const SCOPE_OPTIONS = [
  'Full 8 Service Monthly Growth Retainer (All 4 Branches)',
  'Full Retainer Plus Master Photography Library Add On',
  'Full Retainer Plus Corporate Catering Portal Add On',
  'Executive Discovery Call Before Kickoff',
] as const;

export const BRANCH_FOCUS_OPTIONS = [
  'All 4 Karachi Branches',
  'Espresso Shahbaz · DHA Phase 6',
  'Espresso Tipu Sultan · Tipu Sultan Road',
  'Espresso Dolmen Mall Clifton',
  'House of Bougainvillea · DHA Phase 8',
] as const;

function sanitizeUserInput(value: string): string {
  return value.replace(/[-–—]+/g, ' ').replace(/\s+/g, ' ').trim();
}

export function buildBookingSubject(draft: BookingDraft): string {
  const cleanBranch = sanitizeUserInput(draft.branchFocus || BRANCH_FOCUS_OPTIONS[0]);
  return `Espresso Commercial Growth Proposal Kickoff · ${cleanBranch}`;
}

export function buildBookingMessage(draft: BookingDraft): string {
  const cleanName = sanitizeUserInput(draft.contactName);
  const cleanPhone = sanitizeUserInput(draft.contactPhone);
  const cleanNotes = sanitizeUserInput(draft.notes);
  const cleanScope = sanitizeUserInput(draft.scope || SCOPE_OPTIONS[0]);
  const cleanBranch = sanitizeUserInput(draft.branchFocus || BRANCH_FOCUS_OPTIONS[0]);

  const lines = [
    `Hello ${AGENCY_CONFIG.name} Team,`,
    '',
    `We reviewed the Commercial Growth Proposal prepared for ${CLIENT_CONFIG.brandName} (${CLIENT_CONFIG.instagramHandle}) and would like to proceed.`,
    '',
    `Selected Scope: ${cleanScope}`,
    `Branch Focus: ${cleanBranch}`,
    `Confirmed Monthly Investment Reference: ${CHAPTER_08.formattedTotal} (ad spend billed separately)`,
  ];

  if (cleanName) {
    lines.push(`Contact Name: ${cleanName}`);
  }
  if (cleanPhone) {
    lines.push(`Direct Phone: ${cleanPhone}`);
  }
  if (cleanNotes) {
    lines.push(`Additional Notes: ${cleanNotes}`);
  }

  lines.push(
    '',
    'Please share the onboarding schedule and initial production dates for our Karachi branches.',
    '',
    `Prepared via ${CLIENT_CONFIG.subdomain} · ${AGENCY_CONFIG.name} (${AGENCY_CONFIG.instagramHandle})`
  );

  return lines.join('\n');
}

export interface ContactActionUrls {
  subject: string;
  body: string;
  mailtoUrl: string;
  gmailUrl: string;
  zohoUrl: string;
  outlookUrl: string;
  whatsappUrl: string;
  telUrl: string;
}

export function buildContactActionUrls(draft: BookingDraft): ContactActionUrls {
  const subject = buildBookingSubject(draft);
  const body = buildBookingMessage(draft);
  const encodedTo = encodeURIComponent(AGENCY_CONFIG.email);
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);

  return {
    subject,
    body,
    mailtoUrl: `mailto:${AGENCY_CONFIG.email}?subject=${encodedSubject}&body=${encodedBody}`,
    gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedTo}&su=${encodedSubject}&body=${encodedBody}`,
    zohoUrl: `https://mail.zoho.com/zm/#compose?to=${encodedTo}&subject=${encodedSubject}&content=${encodedBody}`,
    outlookUrl: `https://outlook.live.com/mail/0/deeplink/compose?to=${encodedTo}&subject=${encodedSubject}&body=${encodedBody}`,
    whatsappUrl: `${AGENCY_CONFIG.whatsappHref}?text=${encodedBody}`,
    telUrl: AGENCY_CONFIG.phoneHref,
  };
}
