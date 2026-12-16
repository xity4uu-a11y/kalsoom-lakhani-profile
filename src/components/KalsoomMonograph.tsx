"use client";

import React, { useState } from "react";
import {
  CAREER_TIMELINE,
  PORTFOLIO_COMPANIES,
  PUBLISHED_OUTLETS,
  VERBATIM_PASSAGES,
  WRITING_AND_PRESS,
} from "@/data/monograph";

export function KalsoomMonograph() {
  const [openId, setOpenId] = useState<string>("i2i-ventures");
  const [quoteIdx, setQuoteIdx] = useState<number>(0);

  const activeQuote = VERBATIM_PASSAGES[quoteIdx] ?? VERBATIM_PASSAGES[0];

  return (
    <div className="min-h-screen bg-[#fcfcfa] text-[#141413]">
      {/* QUIET EDITORIAL HEADER */}
      <header className="sticky top-0 z-30 border-b border-[#ecebe5] bg-[#fcfcfa]/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1260px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <a
            href="#top"
            className="text-[15px] font-medium tracking-[-0.015em] text-[#141413] transition-opacity hover:opacity-65"
          >
            Kalsoom Lakhani
          </a>

          <nav aria-label="Primary" className="flex items-center gap-6 sm:gap-9">
            {[
              { label: "Story", href: "#story" },
              { label: "Portfolio", href: "#portfolio" },
              { label: "Work", href: "#work" },
              { label: "Writing", href: "#writing" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] font-normal text-[#5a5a56] transition-colors hover:text-[#141413]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        {/* COVER SPREAD — LITERARY VENTURE MONOGRAPH */}
        <section className="mx-auto max-w-[1260px] px-6 pb-20 pt-14 sm:px-10 lg:px-14 lg:pb-24 lg:pt-18">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6 lg:min-h-[580px] lg:py-4">
              <div>
                <p className="text-[13px] font-normal text-[#676762]">
                  Washington, D.C. · Islamabad · Karachi
                </p>

                <h1 className="mt-7 font-editorial text-[58px] font-normal leading-[1.0] tracking-[-0.025em] text-[#141413] sm:text-[74px] lg:text-[84px]">
                  Kalsoom
                  <br />
                  Lakhani
                </h1>

                <p className="mt-9 max-w-[470px] text-[17px] font-light leading-[1.7] text-[#3c3c38]">
                  Co-Founder and General Partner of i2i Ventures, Pakistan’s first
                  female-led institutional venture capital fund, and Founder of
                  Invest2Innovate. Backing early-stage founders and writing on
                  frontier-market entrepreneurship since 2008.
                </p>
              </div>

              <div className="mt-14 border-t border-[#e6e5df] pt-7 lg:mt-0">
                <div className="flex flex-wrap items-center gap-x-9 gap-y-3 text-[13px] text-[#141413]">
                  <a
                    href="#story"
                    className="inline-flex items-center gap-2 border-b border-[#141413] pb-1 transition-opacity hover:opacity-60"
                  >
                    <span>Read profile</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                  <a
                    href="#writing"
                    className="inline-flex items-center gap-2 border-b border-transparent pb-1 text-[#5a5a56] transition-colors hover:border-[#141413] hover:text-[#141413]"
                  >
                    <span>Essays &amp; press</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <a
                    href="https://www.i2iventures.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border-b border-transparent pb-1 text-[#5a5a56] transition-colors hover:border-[#141413] hover:text-[#141413]"
                  >
                    <span>i2i Ventures</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>

            <figure className="lg:col-span-5 lg:col-start-8">
              <div className="overflow-hidden bg-[#f1f0eb]">
                <img
                  src="/images/desk-study.jpg"
                  alt="Afternoon sunlight falling across a sandstone and walnut desk holding a dark-green clothbound journal, fountain pen, and ceramic cup"
                  className="aspect-[3/4] w-full object-cover object-center"
                />
              </div>
              <figcaption className="mt-3.5 flex items-center justify-between text-[12px] text-[#757570]">
                <span>Field notes — Writing, research &amp; venture capital</span>
                <span>Edition I</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* QUIET BYLINES & MEDIA BAND */}
        <section
          aria-label="Written for and featured in"
          className="border-y border-[#e8e7e1] bg-[#f5f4f0]"
        >
          <div className="mx-auto flex max-w-[1260px] flex-col gap-5 px-6 py-6 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-14">
            <span className="shrink-0 text-[12px] text-[#6d6d68]">
              Bylines &amp; coverage
            </span>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
              {PUBLISHED_OUTLETS.map((outlet) => (
                <span
                  key={outlet}
                  className="font-editorial text-[19px] font-normal text-[#2a2a27]"
                >
                  {outlet}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* LONG-FORM BIOGRAPHY */}
        <section
          id="story"
          className="mx-auto max-w-[1260px] px-6 py-24 sm:px-10 lg:px-14 lg:py-32"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <h2 className="font-editorial text-[42px] font-normal leading-[1.06] tracking-[-0.02em] text-[#141413] sm:text-[48px]">
                  The Story
                </h2>
                <p className="mt-5 max-w-[260px] text-[14px] font-light leading-[1.72] text-[#64645f]">
                  From launching an independent Pakistani journal in 2008 to
                  building the country’s first startup accelerator and its first
                  female-led venture capital fund.
                </p>
              </div>
            </div>

            <div className="space-y-8 lg:col-span-7 lg:col-start-6">
              <p className="font-editorial text-[24px] font-normal leading-[1.52] tracking-[-0.01em] text-[#141413] sm:text-[26px]">
                Long before global venture capital looked toward Pakistan, Kalsoom
                Lakhani was documenting its builders—first as a writer refusing
                single-story headlines, then as an accelerator founder, and today
                as a General Partner writing institutional first checks.
              </p>

              <div className="space-y-6 text-[16px] font-light leading-[1.82] text-[#3d3d39]">
                <p>
                  Born in Dubai to a Bangladeshi mother and Pakistani father and
                  raised between Dhaka and Islamabad, she studied Foreign Affairs
                  and Middle East Studies at the University of Virginia before
                  completing her Master’s in International Affairs and Conflict
                  Resolution at George Washington University’s Elliott School in
                  2006.
                </p>

                <p>
                  In January 2008, frustrated by reductive Western coverage of
                  Pakistan, she started writing late at night on{" "}
                  <strong className="font-medium text-[#141413]">
                    CHUP (Changing Up Pakistan)
                  </strong>
                  —spotlighting independent filmmakers, artists, and civic
                  builders. That editorial voice quickly crossed into{" "}
                  <em>The Washington Post</em>, <em>Foreign Policy</em>, and{" "}
                  <em>Dawn</em>, and led her from strategic communications into
                  venture philanthropy and social impact investing.
                </p>

                <p>
                  In September 2011, she founded{" "}
                  <strong className="font-medium text-[#141413]">
                    Invest2Innovate (i2i)
                  </strong>
                  , launching Pakistan’s first formal startup accelerator cohort
                  in 2012. Over the following decade, i2i expanded into startup
                  acceleration, market intelligence (i2i Insights), and frontier
                  ecosystem building across South and Southeast Asia—earning
                  recognition from Ashoka Changemakers, the World Economic Forum,
                  and the Atlantic Council.
                </p>

                <p>
                  Seeing founders routinely offered predatory terms in an
                  under-capitalized market, she partnered with Misbah Naqvi in
                  August 2019 to launch{" "}
                  <strong className="font-medium text-[#141413]">
                    i2i Ventures
                  </strong>
                  —Pakistan’s first female-founded institutional venture capital
                  fund. Stepping back as CEO of Invest2Innovate in late 2020 to
                  focus full-time on the fund, she has backed category leaders
                  including Safepay, Abhi, CreditBook, Swag Kicks, DealCart,
                  Tazah, Rider, and Oraan.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ARCHITECTURAL DIPTYCH — KARACHI MODERNISM & FIELD NOTES */}
        <section className="bg-[#f4f3ef] py-20 lg:py-28">
          <div className="mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-14">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
              <figure>
                <div className="overflow-hidden bg-[#e8e7e1]">
                  <img
                    src="/images/courtyard-arches.jpg"
                    alt="Monochrome travertine architectural courtyard with clean arches and a palm shadow on plastered stone"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-4 flex flex-col gap-1 border-t border-[#dfded7] pt-3.5 text-[12.5px] leading-relaxed text-[#5c5c57]">
                  <span className="font-medium text-[#141413]">
                    Plate I — Frontier Architecture
                  </span>
                  <span>
                    Building patient institutional capital across Islamabad,
                    Karachi, and overlooked growth markets since 2011.
                  </span>
                </figcaption>
              </figure>

              <figure>
                <div className="overflow-hidden bg-[#e8e7e1]">
                  <img
                    src="/images/library-study.jpg"
                    alt="Monochrome overhead still life of a blank linen notebook, deckle-edge paper sheets, and tortoiseshell eyeglasses on stone"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-4 flex flex-col gap-1 border-t border-[#dfded7] pt-3.5 text-[12.5px] leading-relaxed text-[#5c5c57]">
                  <span className="font-medium text-[#141413]">
                    Plate II — Research &amp; Narrative
                  </span>
                  <span>
                    From CHUP and i2i Insights to candid founder letters on
                    Medium, pairing ecosystem data with lived context.
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* SELECTED i2i VENTURES PORTFOLIO — CLEAN TYPOGRAPHIC LEDGER */}
        <section
          id="portfolio"
          className="mx-auto max-w-[1260px] px-6 py-24 sm:px-10 lg:px-14 lg:py-28"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-editorial text-[42px] font-normal leading-[1.06] tracking-[-0.02em] text-[#141413] sm:text-[48px]">
                Selected
                <br />
                Portfolio
              </h2>
              <p className="mt-5 max-w-[270px] text-[14px] font-light leading-[1.72] text-[#64645f]">
                Pre-seed and seed companies backed through i2i Ventures across
                fintech, commerce, logistics, agritech, and digital
                infrastructure.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 gap-x-10 divide-y divide-[#e6e5df] border-y border-[#e6e5df] sm:grid-cols-2">
                {PORTFOLIO_COMPANIES.map((company) => (
                  <div
                    key={company.name}
                    className="flex flex-col justify-between py-4"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-editorial text-[22px] font-normal text-[#141413]">
                        {company.name}
                      </span>
                      <span className="text-[12px] text-[#757570]">
                        {company.sector}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] font-light text-[#595954]">
                      {company.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DEEP FOREST EDITORIAL QUOTE PLATE — HER EXACT WORDS */}
        <section className="bg-[#16261e] py-28 text-[#f5f4ef] lg:py-36">
          <div className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-14">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
              <span className="text-[13px] font-light text-[#b2beb7]">
                In Her Own Words — {activeQuote.context}
              </span>

              <div
                className="flex items-center gap-6"
                role="tablist"
                aria-label="Selected quotes"
              >
                {VERBATIM_PASSAGES.map((item, idx) => {
                  const selected = idx === quoteIdx;
                  return (
                    <button
                      key={item.numeral}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setQuoteIdx(idx)}
                      className={`pb-1 font-editorial text-[19px] transition-colors ${
                        selected
                          ? "border-b border-white text-white"
                          : "border-b border-transparent text-[#85968c] hover:text-[#dce4df]"
                      }`}
                    >
                      {item.numeral}
                    </button>
                  );
                })}
              </div>
            </div>

            <blockquote className="mt-12 lg:mt-16">
              <p className="font-editorial text-[32px] font-light leading-[1.24] tracking-[-0.015em] text-white sm:text-[42px] lg:text-[50px]">
                “{activeQuote.quote}”
              </p>
              <footer className="mt-10 text-[14px] font-light text-[#b2beb7]">
                — Kalsoom Lakhani · {activeQuote.source}
              </footer>
            </blockquote>
          </div>
        </section>

        {/* WORK & MILESTONES LEDGER */}
        <section
          id="work"
          className="mx-auto max-w-[1260px] px-6 py-24 sm:px-10 lg:px-14 lg:py-28"
        >
          <div className="flex flex-col justify-between gap-4 pb-12 sm:flex-row sm:items-end">
            <h2 className="font-editorial text-[42px] font-normal leading-[1.06] tracking-[-0.02em] text-[#141413] sm:text-[48px]">
              Work &amp; Institutions
            </h2>
            <p className="text-[13px] text-[#757570]">
              Select any chapter to read archival context
            </p>
          </div>

          <div className="divide-y divide-[#e6e5df] border-y border-[#e6e5df]">
            {CAREER_TIMELINE.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? "" : item.id)}
                    className="group grid w-full grid-cols-12 items-baseline gap-4 py-6 text-left transition-colors hover:bg-[#f6f5f1]"
                  >
                    <span className="col-span-4 text-[13px] text-[#757570] sm:col-span-3 lg:col-span-2">
                      {item.period}
                    </span>

                    <span className="col-span-7 font-editorial text-[24px] font-normal leading-tight text-[#141413] sm:col-span-5 lg:col-span-4 sm:text-[27px]">
                      {item.institution}
                    </span>

                    <span className="col-span-10 col-start-1 text-[14px] text-[#454540] sm:col-span-3 sm:col-start-auto lg:col-span-3">
                      {item.role}
                    </span>

                    <span className="hidden whitespace-nowrap text-right text-[13px] text-[#757570] lg:col-span-2 lg:block">
                      {item.place.split(" · ")[0]}
                    </span>

                    <span
                      aria-hidden="true"
                      className="col-span-1 col-start-12 row-start-1 text-right text-[18px] font-light text-[#757570] transition-colors group-hover:text-[#141413] sm:row-start-auto"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="grid grid-cols-12 pb-7 pt-1">
                      <div className="col-span-12 sm:col-span-9 sm:col-start-4 lg:col-span-8 lg:col-start-3">
                        <p className="max-w-2xl text-[15px] font-light leading-[1.78] text-[#454540]">
                          {item.note}
                        </p>
                        <p className="mt-3 text-[12px] text-[#80807a]">
                          {item.place}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* SELECTED WRITING, ESSAYS & PRESS ARCHIVE */}
        <section
          id="writing"
          className="border-t border-[#e8e7e1] bg-white py-24 lg:py-28"
        >
          <div className="mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-14">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="font-editorial text-[42px] font-normal leading-[1.06] tracking-[-0.02em] text-[#141413] sm:text-[48px]">
                  Writing &amp;
                  <br />
                  Press
                </h2>
                <p className="mt-5 max-w-[270px] text-[14px] font-light leading-[1.72] text-[#64645f]">
                  Original Medium essays, interviews on Pakistani venture
                  capital, and institutional speaker directories.
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="divide-y divide-[#e6e5df] border-t border-[#e6e5df]">
                  {WRITING_AND_PRESS.map((entry) => (
                    <a
                      key={entry.href}
                      href={entry.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group grid grid-cols-12 items-baseline gap-4 py-5 transition-colors hover:bg-[#fafaf7]"
                    >
                      <span className="col-span-2 text-[13px] text-[#757570] sm:col-span-1">
                        {entry.year}
                      </span>
                      <span className="col-span-9 text-[13.5px] font-medium text-[#141413] sm:col-span-3">
                        {entry.outlet}
                      </span>
                      <span className="col-span-11 col-start-1 text-[15px] font-light text-[#454540] transition-colors group-hover:text-[#141413] sm:col-span-7 sm:col-start-auto">
                        {entry.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className="col-span-1 col-start-12 row-start-1 text-right text-[14px] text-[#757570] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#141413] sm:row-start-auto"
                      >
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* CORRESPONDENCE & QUIET COLOPHON */}
      <footer
        id="contact"
        className="border-t border-[#e6e5df] bg-[#f5f4f0] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-editorial text-[38px] font-normal leading-[1.08] text-[#141413] sm:text-[44px]">
                Correspondence
              </h2>
              <p className="mt-4 max-w-sm text-[15px] font-light leading-[1.72] text-[#595954]">
                For pre-seed and seed pitches, keynote invitations, or research
                inquiries via i2i Ventures and Invest2Innovate.
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="divide-y divide-[#dfded7] border-t border-[#dfded7]">
                {[
                  {
                    label: "i2i Ventures",
                    detail: "i2iventures.com · ventures@invest2innovate.com",
                    href: "https://www.i2iventures.com/contact",
                  },
                  {
                    label: "Medium Essays",
                    detail: "kalsoom82.medium.com",
                    href: "https://kalsoom82.medium.com/",
                  },
                  {
                    label: "LinkedIn",
                    detail: "linkedin.com/in/kalsoomlakhani",
                    href: "https://www.linkedin.com/in/kalsoomlakhani",
                  },
                  {
                    label: "Atlantic Council",
                    detail: "South Asia Center Directory",
                    href: "https://www.atlanticcouncil.org/expert/kalsoom-lakhani/",
                  },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-baseline justify-between gap-4 py-4 text-[14px] transition-colors hover:text-[#141413]"
                  >
                    <span className="font-medium text-[#141413]">
                      {link.label}
                    </span>
                    <span className="flex items-center gap-2 text-[13px] font-light text-[#64645f] group-hover:text-[#141413]">
                      <span>{link.detail}</span>
                      <span aria-hidden="true">↗</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-20 flex flex-col justify-between gap-3 border-t border-[#dfded7] pt-8 text-[12px] text-[#757570] sm:flex-row sm:items-center">
            <span>Kalsoom Lakhani</span>
            <span>Washington, D.C. · Islamabad · Karachi</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
