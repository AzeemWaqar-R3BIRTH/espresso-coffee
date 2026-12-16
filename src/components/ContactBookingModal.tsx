import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Mail, MessageCircle, Phone, X } from 'lucide-react';
import { AGENCY_CONFIG } from '../data/proposalData';
import {
  BRANCH_FOCUS_OPTIONS,
  SCOPE_OPTIONS,
  buildContactActionUrls,
  type BookingDraft,
} from '../utils/contactTemplates';

interface ContactBookingModalProps {
  isOpen: boolean;
  initialScope?: string;
  onClose: () => void;
}

function copyTextWithFallback(text: string): boolean {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).catch(() => {
        fallbackCopy(text);
      });
      return true;
    }
    return fallbackCopy(text);
  } catch {
    return fallbackCopy(text);
  }
}

function fallbackCopy(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ContactBookingModal({
  isOpen,
  initialScope,
  onClose,
}: ContactBookingModalProps) {
  const [draft, setDraft] = useState<BookingDraft>({
    scope: initialScope || SCOPE_OPTIONS[0],
    branchFocus: BRANCH_FOCUS_OPTIONS[0],
    contactName: '',
    contactPhone: '',
    notes: '',
  });
  const [copiedKey, setCopiedKey] = useState<'email' | 'message' | null>(null);

  useEffect(() => {
    if (initialScope) {
      setDraft((prev) => ({ ...prev, scope: initialScope }));
    }
  }, [initialScope]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const actions = useMemo(() => buildContactActionUrls(draft), [draft]);

  if (!isOpen) return null;

  const handleCopy = (kind: 'email' | 'message', value: string) => {
    copyTextWithFallback(value);
    setCopiedKey(kind);
    window.setTimeout(() => setCopiedKey(null), 2200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      data-cursor-theme="light"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#062822]/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto border editorial-hairline bg-[#FAF8F4] text-[#093B32] shadow-2xl">
        {/* Modal Header */}
        <div
          data-cursor-theme="dark"
          className="flex items-start justify-between gap-4 bg-[#093B32] px-5 py-5 text-[#FAF8F4] sm:px-7"
        >
          <div>
            <p className="eyebrow-label-dark">Direct Executive Desk · {AGENCY_CONFIG.name}</p>
            <h2 id="booking-modal-title" className="mt-1 font-serif text-2xl font-medium">
              Order Your Growth for Espresso
            </h2>
            <p className="mt-1 text-xs text-[#E5C6A0]">
              {AGENCY_CONFIG.email} · {AGENCY_CONFIG.phoneDisplay} · {AGENCY_CONFIG.instagramHandle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Order Your Growth Modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#E5C6A0]/30 text-[#FAF8F4] transition-colors hover:border-[#FFCA28] hover:text-[#FFCA28]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form Fields & Live Brief Preview */}
        <div className="space-y-4 p-4 sm:p-6">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="booking-scope" className="eyebrow-label block">
                Selected Scope
              </label>
              <select
                id="booking-scope"
                value={draft.scope}
                onChange={(e) => setDraft((prev) => ({ ...prev, scope: e.target.value }))}
                className="mt-1 w-full border editorial-hairline bg-[#F2EFE9] px-3 py-2 text-sm text-[#093B32]"
              >
                {SCOPE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="booking-branch" className="eyebrow-label block">
                Branch Focus
              </label>
              <select
                id="booking-branch"
                value={draft.branchFocus}
                onChange={(e) => setDraft((prev) => ({ ...prev, branchFocus: e.target.value }))}
                className="mt-1 w-full border editorial-hairline bg-[#F2EFE9] px-3 py-2 text-sm text-[#093B32]"
              >
                {BRANCH_FOCUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="booking-name" className="eyebrow-label block">
                Your Name (Optional)
              </label>
              <input
                id="booking-name"
                type="text"
                value={draft.contactName}
                onChange={(e) => setDraft((prev) => ({ ...prev, contactName: e.target.value }))}
                placeholder="Founder or Managing Director"
                className="mt-1 w-full border editorial-hairline bg-[#F2EFE9] px-3 py-2 text-sm text-[#093B32] placeholder:text-[#093B32]/45"
              />
            </div>

            <div>
              <label htmlFor="booking-phone" className="eyebrow-label block">
                Direct Phone (Optional)
              </label>
              <input
                id="booking-phone"
                type="tel"
                value={draft.contactPhone}
                onChange={(e) => setDraft((prev) => ({ ...prev, contactPhone: e.target.value }))}
                placeholder="+92 300 0000000"
                className="mt-1 w-full border editorial-hairline bg-[#F2EFE9] px-3 py-2 text-sm text-[#093B32] placeholder:text-[#093B32]/45"
              />
            </div>
          </div>

          <div>
            <label htmlFor="booking-notes" className="eyebrow-label block">
              Preferred Kickoff Notes (Optional)
            </label>
            <textarea
              id="booking-notes"
              rows={2}
              value={draft.notes}
              onChange={(e) => setDraft((prev) => ({ ...prev, notes: e.target.value }))}
              placeholder="Preferred onboarding date or priority Karachi branch"
              className="mt-1 w-full border editorial-hairline bg-[#F2EFE9] px-3 py-2 text-sm text-[#093B32] placeholder:text-[#093B32]/45"
            />
          </div>

          {/* Live Brief Preview */}
          <div className="border editorial-hairline bg-[#F2EFE9] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="eyebrow-label">Live Message Preview</span>
              <span className="text-xs text-[#7A522C]">Ready for Email or WhatsApp</span>
            </div>
            <pre className="mt-2 max-h-28 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#093B32]/85">
              {actions.body}
            </pre>
          </div>

          {/* 1-Click Webmail & Direct Messaging Actions */}
          <div className="space-y-3">
            <p className="eyebrow-label">Send Instantly via Your Preferred Channel</p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={actions.gmailUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#093B32] px-4 py-2.5 text-xs font-semibold text-[#FAF8F4] transition-colors hover:bg-[#0d4f43]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Open in Gmail Web</span>
              </a>

              <a
                href={actions.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#7A522C] px-4 py-2.5 text-xs font-semibold text-[#FAF8F4] transition-colors hover:bg-[#614021]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Send via WhatsApp</span>
              </a>

              <a
                href={actions.zohoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border editorial-hairline bg-[#F2EFE9] px-4 py-2.5 text-xs font-semibold text-[#093B32] transition-colors hover:bg-[#093B32] hover:text-[#FAF8F4]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Open in Zoho Mail Web</span>
              </a>

              <a
                href={actions.outlookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border editorial-hairline bg-[#F2EFE9] px-4 py-2.5 text-xs font-semibold text-[#093B32] transition-colors hover:bg-[#093B32] hover:text-[#FAF8F4]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Open in Outlook Web</span>
              </a>

              <a
                href={actions.mailtoUrl}
                className="inline-flex items-center justify-center gap-2 border editorial-hairline bg-[#FAF8F4] px-4 py-2.5 text-xs font-semibold text-[#093B32] transition-colors hover:bg-[#F2EFE9]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Default Mail App</span>
              </a>

              <a
                href={actions.telUrl}
                className="inline-flex items-center justify-center gap-2 border editorial-hairline bg-[#FAF8F4] px-4 py-2.5 text-xs font-semibold text-[#093B32] transition-colors hover:bg-[#F2EFE9]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call {AGENCY_CONFIG.phoneDisplay}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleCopy('email', AGENCY_CONFIG.email)}
                className="inline-flex items-center gap-1.5 border editorial-hairline bg-[#F2EFE9] px-3.5 py-2 text-xs font-semibold text-[#093B32] transition-colors hover:border-[#093B32]"
              >
                {copiedKey === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#093B32]" />
                    <span>Email Address Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy('message', actions.body)}
                className="inline-flex items-center gap-1.5 border editorial-hairline bg-[#F2EFE9] px-3.5 py-2 text-xs font-semibold text-[#093B32] transition-colors hover:border-[#093B32]"
              >
                {copiedKey === 'message' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#093B32]" />
                    <span>Full Message Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Full Message</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
