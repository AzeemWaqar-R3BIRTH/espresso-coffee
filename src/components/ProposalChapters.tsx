import {
  ArrowUpRight,
  Download,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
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
  CLIENT_CONFIG,
  CORE_SERVICES,
  formatPkr,
} from '../data/proposalData';
import { GrowthArchitecture2D } from './GrowthArchitecture2D';

interface ProposalChaptersProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onDownloadPdf: () => void;
  onOpenBookingModal: (initialScope?: string) => void;
  onReplayEntrance: () => void;
}

export function ProposalChapters({
  soundEnabled,
  onToggleSound,
  onDownloadPdf,
  onOpenBookingModal,
  onReplayEntrance,
}: ProposalChaptersProps) {
  return (
    <main>
      {/* =====================================================================
          CHAPTER 01 · THE URGENT WAKE UP (Warm Stone #F2EFE9 · ZERO PRICING)
      ===================================================================== */}
      <section
        id="chapter-01"
        data-cursor-theme="light"
        className="scroll-mt-16 border-b editorial-hairline bg-[#F2EFE9] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Hero Hook Column */}
            <div className="lg:col-span-7">
              <p className="eyebrow-label">{CHAPTER_01.eyebrow}</p>
              <h1 className="mt-4 font-serif text-3xl font-medium leading-[1.12] tracking-tight text-[#093B32] sm:text-4xl lg:text-[3.1rem]">
                {CHAPTER_01.headline}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#093B32]/82 sm:text-[17px]">
                {CHAPTER_01.deck}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#chapter-04"
                  className="inline-flex items-center gap-2 whitespace-nowrap bg-[#093B32] px-5 py-3 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#0d4f43]"
                >
                  <span>Explore the 2D Growth System</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={onDownloadPdf}
                  className="inline-flex items-center gap-2 whitespace-nowrap border editorial-hairline bg-[#FAF8F4] px-5 py-3 text-sm font-semibold text-[#093B32] transition-colors hover:border-[#093B32]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Full Proposal PDF</span>
                </button>
              </div>
            </div>

            {/* Verified Client & 4 Karachi Branches Dossier Card */}
            <aside className="border editorial-hairline bg-[#FAF8F4] p-5 sm:p-6 lg:col-span-5">
              <div className="flex items-start justify-between gap-4 border-b editorial-hairline pb-4">
                <div>
                  <p className="eyebrow-label">Verified Client Dossier</p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-[#093B32]">
                    {CLIENT_CONFIG.brandName}
                  </h2>
                  <p className="mt-1 text-xs text-[#093B32]/75">
                    {CLIENT_CONFIG.industry} · {CLIENT_CONFIG.city}
                  </p>
                </div>
                <span className="tabular-metrics shrink-0 whitespace-nowrap text-xs font-medium text-[#7A522C]">
                  4 Branches
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-b editorial-hairline pb-4 text-xs font-semibold text-[#093B32]">
                <a
                  href={CLIENT_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#7A522C]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#7A522C]" />
                  <span>{CLIENT_CONFIG.instagramHandle}</span>
                </a>
                <span aria-hidden="true" className="text-[#093B32]/25">·</span>
                <a
                  href={CLIENT_CONFIG.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#7A522C]"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#7A522C]" />
                  <span>{CLIENT_CONFIG.websiteLabel}</span>
                </a>
                <span aria-hidden="true" className="text-[#093B32]/25">·</span>
                <a
                  href={AGENCY_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#7A522C] hover:text-[#093B32]"
                >
                  <span>Prepared by {AGENCY_CONFIG.instagramHandle}</span>
                </a>
              </div>

              <ul className="mt-4 divide-y divide-[#093B32]/12">
                {CLIENT_CONFIG.branches.map((branch) => (
                  <li key={branch.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#093B32]">
                          {branch.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#093B32]/72">
                          {branch.area} · {branch.hours}
                        </p>
                      </div>
                      <a
                        href={branch.mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#7A522C] hover:text-[#093B32]"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        <span>Maps</span>
                      </a>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#093B32]/65">
                      {branch.physicalAsset}
                    </p>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          {/* 4 What Waiting Costs You Every Day Cards */}
          <div className="mt-14 sm:mt-16">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b editorial-hairline pb-3">
              <h2 className="font-serif text-2xl font-medium text-[#9A3412] sm:text-3xl">
                {CHAPTER_01.waitingCostsTitle}
              </h2>
              <span className="eyebrow-label text-[#9A3412]">Daily Revenue & Prestige Risk</span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CHAPTER_01.waitingCosts.map((card) => (
                <article
                  key={card.index}
                  className="flex flex-col justify-between border border-[#9A3412]/20 bg-[#FBF6F1] p-5"
                >
                  <div>
                    <span className="tabular-metrics text-xs font-semibold text-[#9A3412]">
                      RISK {card.index}
                    </span>
                    <h3 className="mt-2 font-serif text-lg font-medium leading-snug text-[#093B32]">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#093B32]/80">
                      {card.summary}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-[#9A3412]/15 pt-3 text-xs font-medium text-[#9A3412]">
                    {card.impactNote}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* 4 Immediate Business Gains Cards */}
          <div className="mt-12 sm:mt-14">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b editorial-hairline pb-3">
              <h2 className="font-serif text-2xl font-medium text-[#093B32] sm:text-3xl">
                {CHAPTER_01.immediateGainsTitle}
              </h2>
              <span className="eyebrow-label">Compounding Commercial Upside</span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CHAPTER_01.immediateGains.map((card) => (
                <article
                  key={card.index}
                  className="flex flex-col justify-between border editorial-hairline bg-[#FAF8F4] p-5"
                >
                  <div>
                    <span className="tabular-metrics text-xs font-semibold text-[#7A522C]">
                      GAIN {card.index}
                    </span>
                    <h3 className="mt-2 font-serif text-lg font-medium leading-snug text-[#093B32]">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#093B32]/80">
                      {card.summary}
                    </p>
                  </div>
                  <p className="mt-5 border-t editorial-hairline pt-3 text-xs font-semibold text-[#093B32]">
                    {card.impactNote}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 02 · BRAND AUDIT & THE REVENUE LEAK (Ivory #FAF8F4)
      ===================================================================== */}
      <section
        id="chapter-02"
        data-cursor-theme="light"
        className="scroll-mt-16 border-b editorial-hairline bg-[#FAF8F4] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow-label">{CHAPTER_02.eyebrow}</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#093B32] sm:text-4xl">
              {CHAPTER_02.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#093B32]/80">
              {CHAPTER_02.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
            {/* Column 1: Assets Already Paid For */}
            <div className="border editorial-hairline bg-[#F2EFE9] p-6 sm:p-8">
              <p className="eyebrow-label">Strengths to Protect</p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#093B32]">
                {CHAPTER_02.strengthsTitle}
              </h3>

              <div className="mt-6 divide-y divide-[#093B32]/14">
                {CHAPTER_02.strengths.map((item) => (
                  <div key={item.index} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex items-baseline gap-3">
                      <span className="tabular-metrics text-xs font-semibold text-[#7A522C]">
                        {item.index}
                      </span>
                      <h4 className="font-serif text-lg font-medium text-[#093B32]">
                        {item.title}
                      </h4>
                    </div>
                    <p className="mt-2 pl-7 text-sm leading-relaxed text-[#093B32]/80">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Specific Strategic Leaks Fixed */}
            <div className="border border-[#9A3412]/22 bg-[#FBF6F1] p-6 sm:p-8">
              <p className="eyebrow-label text-[#9A3412]">Priority Fixes</p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#9A3412]">
                {CHAPTER_02.leaksTitle}
              </h3>

              <div className="mt-6 divide-y divide-[#9A3412]/15">
                {CHAPTER_02.leaks.map((item) => (
                  <div key={item.index} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex items-baseline gap-3">
                      <span className="tabular-metrics text-xs font-semibold text-[#9A3412]">
                        {item.index}
                      </span>
                      <h4 className="font-serif text-lg font-medium text-[#093B32]">
                        {item.title}
                      </h4>
                    </div>
                    <p className="mt-2 pl-7 text-sm leading-relaxed text-[#093B32]/80">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 03 · THE COMPETITIVE LANDSCAPE (Warm Stone #F2EFE9 · 5 RIVALS)
      ===================================================================== */}
      <section
        id="chapter-03"
        data-cursor-theme="light"
        className="scroll-mt-16 border-b editorial-hairline bg-[#F2EFE9] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow-label">{CHAPTER_03.eyebrow}</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#093B32] sm:text-4xl">
              {CHAPTER_03.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#093B32]/80">
              {CHAPTER_03.subtitle}
            </p>
          </div>

          <div className="mt-10 space-y-4">
            {CHAPTER_03.competitors.map((rival, idx) => (
              <article
                key={rival.id}
                className="grid grid-cols-1 gap-5 border editorial-hairline bg-[#FAF8F4] p-5 sm:p-6 lg:grid-cols-12"
              >
                <div className="lg:col-span-3">
                  <span className="tabular-metrics text-xs font-semibold text-[#7A522C]">
                    RIVAL 0{idx + 1}
                  </span>
                  <h3 className="mt-1.5 font-serif text-xl font-medium text-[#093B32]">
                    {rival.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#093B32]/72">
                    {rival.positioning}
                  </p>
                </div>

                <div className="border-t editorial-hairline pt-4 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                  <p className="eyebrow-label text-[#9A3412]">Why They Steal Orders & Clients</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#093B32]/82">
                    {rival.whyTheySteal}
                  </p>
                </div>

                <div className="border-t editorial-hairline pt-4 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                  <p className="eyebrow-label">{CLIENT_CONFIG.brandName} Counter Strategy</p>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[#093B32]">
                    {rival.counterStrategy}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 04 · CORE GROWTH ARCHITECTURE (Ivory #FAF8F4 · INTERACTIVE 2D)
      ===================================================================== */}
      <section
        id="chapter-04"
        data-cursor-theme="light"
        className="scroll-mt-16 border-b editorial-hairline bg-[#FAF8F4] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow-label">{CHAPTER_04.eyebrow}</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#093B32] sm:text-4xl">
              {CHAPTER_04.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#093B32]/80">
              {CHAPTER_04.subtitle}
            </p>
          </div>

          <div className="mt-10">
            <GrowthArchitecture2D
              soundEnabled={soundEnabled}
              onToggleSound={onToggleSound}
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 05 · SEARCH, REVIEWS & DIRECT WEBSITE CONVERSION (#F2EFE9)
      ===================================================================== */}
      <section
        id="chapter-05"
        data-cursor-theme="light"
        className="scroll-mt-16 border-b editorial-hairline bg-[#F2EFE9] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow-label">{CHAPTER_05.eyebrow}</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#093B32] sm:text-4xl">
              {CHAPTER_05.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#093B32]/80">
              {CHAPTER_05.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CHAPTER_05.pillars.map((pillar) => (
              <article
                key={pillar.index}
                className="flex flex-col border editorial-hairline bg-[#FAF8F4] p-6 sm:p-7"
              >
                <span className="tabular-metrics text-xs font-semibold text-[#7A522C]">
                  PILLAR {pillar.index}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-[#093B32]">
                  {pillar.title}
                </h3>
                <p className="mt-2 border-b editorial-hairline pb-4 text-xs font-semibold text-[#7A522C]">
                  {pillar.subtitle}
                </p>

                <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#093B32]/82">
                  {pillar.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="tabular-metrics mt-0.5 text-xs font-semibold text-[#7A522C]">
                        0{i + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 06 · LOCAL BUZZ, CAMPAIGNS & REPEAT LOYALTY (#FAF8F4)
      ===================================================================== */}
      <section
        id="chapter-06"
        data-cursor-theme="light"
        className="scroll-mt-16 border-b editorial-hairline bg-[#FAF8F4] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow-label">{CHAPTER_06.eyebrow}</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#093B32] sm:text-4xl">
              {CHAPTER_06.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#093B32]/80">
              {CHAPTER_06.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CHAPTER_06.pillars.map((pillar) => (
              <article
                key={pillar.index}
                className="flex flex-col justify-between border editorial-hairline bg-[#F2EFE9] p-6"
              >
                <div>
                  <span className="tabular-metrics text-xs font-semibold text-[#7A522C]">
                    SYSTEM {pillar.index}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-medium leading-snug text-[#093B32]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#093B32]/80">
                    {pillar.summary}
                  </p>
                </div>
                <p className="mt-5 border-t editorial-hairline pt-3.5 text-xs font-semibold text-[#7A522C]">
                  {pillar.outcome}
                </p>
              </article>
            ))}
          </div>

          {/* 4 Stage Commercial Performance Funnel */}
          <div
            data-cursor-theme="dark"
            className="mt-10 border border-[#093B32] bg-[#093B32] p-6 text-[#FAF8F4] sm:p-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b editorial-hairline-dark pb-4">
              <h3 className="font-serif text-2xl font-medium text-[#FAF8F4]">
                {CHAPTER_06.funnelTitle}
              </h3>
              <span className="eyebrow-label-dark">Discover · Consider · Visit · Optimise</span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CHAPTER_06.funnelStages.map((stage) => (
                <div
                  key={stage.step}
                  className="border editorial-hairline-dark bg-[#062822] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="tabular-metrics text-xs font-semibold text-[#FFCA28]">
                      STAGE {stage.step}
                    </span>
                  </div>
                  <h4 className="mt-2 font-serif text-xl font-medium text-[#FAF8F4]">
                    {stage.label}
                  </h4>
                  <p className="mt-1.5 text-xs font-medium text-[#E5C6A0]">
                    {stage.channel}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#FAF8F4]/80">
                    {stage.objective}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 07 · 6 MONTH ROADMAP & 3 PILLAR ACCOUNTABILITY (#F2EFE9)
      ===================================================================== */}
      <section
        id="chapter-07"
        data-cursor-theme="light"
        className="scroll-mt-16 border-b editorial-hairline bg-[#F2EFE9] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow-label">{CHAPTER_07.eyebrow}</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#093B32] sm:text-4xl">
              {CHAPTER_07.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#093B32]/80">
              {CHAPTER_07.subtitle}
            </p>
          </div>

          {/* 3 Phases */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CHAPTER_07.phases.map((phase) => (
              <article
                key={phase.phase}
                className="border editorial-hairline bg-[#FAF8F4] p-6 sm:p-7"
              >
                <div className="flex items-center justify-between border-b editorial-hairline pb-3">
                  <span className="tabular-metrics text-xs font-semibold text-[#7A522C]">
                    {phase.phase}
                  </span>
                  <span className="text-xs font-semibold text-[#093B32]">
                    {phase.timeframe}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-xl font-medium leading-snug text-[#093B32]">
                  {phase.title}
                </h3>

                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#093B32]/82">
                  {phase.milestones.map((milestone, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="tabular-metrics mt-0.5 text-xs font-semibold text-[#7A522C]">
                        0{i + 1}
                      </span>
                      <span>{milestone}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* 3 Pillar Commercial Accountability */}
          <div className="mt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b editorial-hairline pb-3">
              <h3 className="font-serif text-2xl font-medium text-[#093B32]">
                {CHAPTER_07.accountabilityTitle}
              </h3>
              <span className="eyebrow-label">Executive Scorecard Architecture</span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {CHAPTER_07.accountabilityPillars.map((pillar) => (
                <article
                  key={pillar.index}
                  className="border editorial-hairline bg-[#FAF8F4] p-6"
                >
                  <span className="tabular-metrics text-xs font-semibold text-[#7A522C]">
                    PILLAR {pillar.index}
                  </span>
                  <h4 className="mt-2 font-serif text-xl font-medium text-[#093B32]">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-xs font-semibold text-[#7A522C]">
                    {pillar.metricFocus}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#093B32]/80">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 08 · INVESTMENT, DELIVERABLES & ORDER YOUR GROWTH (#FAF8F4)
          (THE ONLY SECTION SHOWING COMMERCIAL PRICING)
      ===================================================================== */}
      <section
        id="chapter-08"
        data-cursor-theme="light"
        className="scroll-mt-16 border-b editorial-hairline bg-[#FAF8F4] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow-label">{CHAPTER_08.eyebrow}</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#093B32] sm:text-4xl">
              {CHAPTER_08.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#093B32]/80">
              {CHAPTER_08.subtitle}
            </p>
          </div>

          {/* Dark #093B32 Confirmed Retainer Banner */}
          <div
            data-cursor-theme="dark"
            data-testid="confirmed-retainer-banner"
            className="mt-10 border border-[#093B32] bg-[#093B32] p-6 text-[#FAF8F4] sm:p-9"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow-label-dark">Confirmed Monthly Commercial Retainer</p>
                <p className="tabular-metrics mt-3 text-4xl font-semibold tracking-tight text-[#FFCA28] sm:text-5xl">
                  {CHAPTER_08.formattedTotal}{' '}
                  <span className="font-sans text-base font-normal text-[#E5C6A0]">
                    per month
                  </span>
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF8F4]/85">
                  {CHAPTER_08.retainerNote}
                </p>
              </div>

              <img
                src="./assets/brand/rex-media-logo-light.png"
                alt={`${AGENCY_CONFIG.name} Logo`}
                className="h-9 w-auto self-start object-contain sm:self-end"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* MANDATORY SINGLE-COLUMN DELIVERABLES LIST (Items 01..08 stacked vertically) */}
          <div className="mt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b editorial-hairline pb-3">
              <h3 className="font-serif text-2xl font-medium text-[#093B32]">
                Monthly Itemized Deliverables
              </h3>
              <span className="tabular-metrics text-xs font-semibold text-[#7A522C]">
                8 Core Services · Single Column Breakdown
              </span>
            </div>

            <ol
              data-testid="chapter-08-deliverables-list"
              className="mt-4 flex flex-col divide-y divide-[#093B32]/14 border editorial-hairline bg-[#F2EFE9]"
            >
              {CORE_SERVICES.map((service) => (
                <li
                  key={service.id}
                  className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <span className="tabular-metrics mt-0.5 shrink-0 text-sm font-semibold text-[#7A522C]">
                      {service.index}
                    </span>
                    <div>
                      <h4 className="font-serif text-lg font-medium text-[#093B32] sm:text-xl">
                        {service.title}
                      </h4>
                      <p className="mt-1 text-xs font-semibold text-[#7A522C]">
                        {service.classification}
                      </p>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#093B32]/82">
                        {service.deliverableSummary}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 pl-9 sm:pl-0 sm:text-right">
                    <span className="tabular-metrics text-lg font-semibold text-[#093B32]">
                      {formatPkr(service.monthlyPricePkr)}
                    </span>
                    <p className="text-xs text-[#093B32]/65">Monthly allocation</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex items-center justify-between border-x border-b editorial-hairline bg-[#093B32] px-5 py-4 text-[#FAF8F4] sm:px-6">
              <span className="text-sm font-semibold tracking-wide uppercase">
                Total Monthly Agency Retainer (Ad Spend Separate)
              </span>
              <span className="tabular-metrics text-xl font-semibold text-[#FFCA28]">
                {CHAPTER_08.formattedTotal}
              </span>
            </div>
          </div>

          {/* Optional Custom Add Ons + Client Responsibilities */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="border editorial-hairline bg-[#F2EFE9] p-6">
              <p className="eyebrow-label">Out of Scope Extensions</p>
              <h3 className="mt-2 font-serif text-xl font-medium text-[#093B32]">
                {CHAPTER_08.optionalAddonsTitle}
              </h3>

              <div className="mt-5 divide-y divide-[#093B32]/14">
                {CHAPTER_08.optionalAddons.map((addon) => (
                  <div key={addon.index} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-serif text-base font-medium text-[#093B32]">
                        {addon.index} · {addon.title}
                      </h4>
                      <span className="text-xs font-semibold text-[#7A522C]">
                        {addon.pricingNote}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#093B32]/78">
                      {addon.scope}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border editorial-hairline bg-[#F2EFE9] p-6">
              <p className="eyebrow-label">Partnership Alignment</p>
              <h3 className="mt-2 font-serif text-xl font-medium text-[#093B32]">
                {CHAPTER_08.clientResponsibilitiesTitle}
              </h3>

              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#093B32]/82">
                {CHAPTER_08.clientResponsibilities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="tabular-metrics mt-0.5 text-xs font-semibold text-[#7A522C]">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Order Your Growth Booking Summary & Direct Actions */}
          <div
            data-cursor-theme="dark"
            className="mt-10 border border-[#093B32] bg-[#093B32] p-6 text-[#FAF8F4] sm:p-9"
          >
            <p className="eyebrow-label-dark">Direct Executive Approval</p>
            <h3 className="mt-2 font-serif text-2xl font-medium text-[#FAF8F4] sm:text-3xl">
              {CHAPTER_08.bookingSummaryTitle}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF8F4]/85 sm:text-base">
              {CHAPTER_08.bookingSummaryBody}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBookingModal()}
                className="inline-flex items-center gap-2 whitespace-nowrap bg-[#FFCA28] px-5 py-3 text-sm font-semibold text-[#093B32] transition-colors hover:bg-[#ffd658]"
              >
                <Mail className="h-4 w-4" />
                <span>Order Your Growth via Email</span>
              </button>

              <a
                href={AGENCY_CONFIG.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap border border-[#E5C6A0]/40 bg-[#062822] px-5 py-3 text-sm font-semibold text-[#FAF8F4] transition-colors hover:border-[#FFCA28] hover:text-[#FFCA28]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp {AGENCY_CONFIG.phoneDisplay}</span>
              </a>

              <a
                href={AGENCY_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 whitespace-nowrap border border-[#E5C6A0]/40 bg-[#062822] px-5 py-3 text-sm font-semibold text-[#FAF8F4] transition-colors hover:border-[#FFCA28] hover:text-[#FFCA28]"
              >
                <Phone className="h-4 w-4" />
                <span>Call {AGENCY_CONFIG.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={onDownloadPdf}
                className="inline-flex items-center gap-2 whitespace-nowrap border border-[#FAF8F4]/35 px-5 py-3 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#FAF8F4] hover:text-[#093B32]"
              >
                <Download className="h-4 w-4" />
                <span>Download Full Proposal PDF</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          EDITORIAL FOOTER (#093B32 Dark Surface + Replay 2D Entrance)
      ===================================================================== */}
      <footer
        data-cursor-theme="dark"
        className="bg-[#093B32] py-12 text-[#FAF8F4]"
      >
        <div className="mx-auto flex max-w-[1260px] flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div className="space-y-4">
            <img
              src="./assets/brand/rex-media-logo-light.png"
              alt={`${AGENCY_CONFIG.name} Logo`}
              className="h-8 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <p className="max-w-md text-sm leading-relaxed text-[#E5C6A0]">
              Commercial Growth Proposal prepared exclusively for {CLIENT_CONFIG.brandName} ({CLIENT_CONFIG.instagramHandle}) by {AGENCY_CONFIG.name}.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#FAF8F4]/85">
              <a href={`mailto:${AGENCY_CONFIG.email}`} className="hover:text-[#FFCA28]">
                {AGENCY_CONFIG.email}
              </a>
              <span aria-hidden="true" className="text-[#E5C6A0]/40">·</span>
              <a href={AGENCY_CONFIG.phoneHref} className="hover:text-[#FFCA28]">
                {AGENCY_CONFIG.phoneDisplay}
              </a>
              <span aria-hidden="true" className="text-[#E5C6A0]/40">·</span>
              <a
                href={AGENCY_CONFIG.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#FFCA28]"
              >
                {AGENCY_CONFIG.websiteLabel}
              </a>
              <span aria-hidden="true" className="text-[#E5C6A0]/40">·</span>
              <a
                href={AGENCY_CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#FFCA28] hover:underline"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>{AGENCY_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onReplayEntrance}
              className="inline-flex items-center gap-2 whitespace-nowrap border border-[#E5C6A0]/35 bg-[#062822] px-4 py-2.5 text-xs font-semibold text-[#E5C6A0] transition-colors hover:border-[#FFCA28] hover:text-[#FFCA28]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay 2D Entrance</span>
            </button>

            <button
              type="button"
              onClick={onDownloadPdf}
              className="inline-flex items-center gap-2 whitespace-nowrap bg-[#FAF8F4] px-4 py-2.5 text-xs font-semibold text-[#093B32] transition-colors hover:bg-[#FFCA28]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Full Proposal PDF</span>
            </button>
          </div>
        </div>
      </footer>
    </main>
  );
}
