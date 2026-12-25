import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaSearch } from "react-icons/fa";
import PublicLayout from "../components/marketing/PublicLayout";
import SectionHeader from "../components/marketing/SectionHeader";
import FAQItem from "../components/marketing/FAQItem";
import Reveal from "../components/marketing/Reveal";
import { FAQ_ITEMS } from "../data/content";

/**
 * Dedicated Frequently Asked Questions page (Stage 3).
 */
function FAQ() {
  const [query, setQuery] = useState("");

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const search = query.trim().toLowerCase();
    if (!search) return true;
    return (
      item.question.toLowerCase().includes(search) ||
      item.answer.toLowerCase().includes(search)
    );
  });

  return (
    <PublicLayout>
      <section className="bg-gradient-to-b from-teal-50/80 via-[#f8f9fc] to-[#f8f9fc] pt-14 pb-10 sm:pt-20 sm:pb-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Help & Answers"
              title="Frequently Asked Questions"
              subtitle="Everything you need to know about PlaceMate roles, resume uploads, security, and academic project scope."
            />

            <div className="relative mx-auto mt-8 max-w-md">
              <FaSearch
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions..."
                aria-label="Search frequently asked questions"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3.5 text-sm text-slate-800 placeholder-slate-400 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {filteredFaqs.length > 0 ? (
            <div className="space-y-3.5">
              {filteredFaqs.map((item, idx) => (
                <FAQItem
                  key={item.question}
                  question={item.question}
                  answer={item.answer}
                  defaultOpen={idx === 0}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="text-base font-semibold text-slate-800">
                No questions matched &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-4 rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
              >
                Show All Questions
              </button>
            </div>
          )}

          <Reveal delay={80}>
            <div className="mt-12 rounded-3xl border border-slate-200/80 bg-white p-7 text-center shadow-sm sm:p-9">
              <h2 className="text-xl font-bold text-slate-900">
                Still Have a Question?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Reach out to the PlaceMate project team for demos, documentation, or feedback.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
                >
                  Contact Us
                  <FaArrowRight className="text-xs" aria-hidden="true" />
                </Link>
                <Link
                  to="/features"
                  className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Explore Features
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicLayout>
  );
}

export default FAQ;
