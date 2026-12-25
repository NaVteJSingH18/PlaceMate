import { Link } from "react-router-dom";
import PublicLayout from "../components/marketing/PublicLayout";
import SectionHeader from "../components/marketing/SectionHeader";
import Reveal from "../components/marketing/Reveal";
import { LEGAL_CONTENT } from "../data/content";

/**
 * Shared legal documentation page for Privacy Policy and Terms of Use (Stage 3).
 */
function LegalPage({ type = "privacy" }) {
  const doc = LEGAL_CONTENT[type] || LEGAL_CONTENT.privacy;
  const alternate =
    type === "privacy"
      ? { label: "Read Terms of Use", to: "/terms" }
      : { label: "Read Privacy Policy", to: "/privacy" };

  return (
    <PublicLayout>
      <section className="bg-gradient-to-b from-teal-50/80 via-[#f8f9fc] to-[#f8f9fc] pt-14 pb-10 sm:pt-20 sm:pb-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow={doc.updated}
              title={doc.title}
              subtitle="Transparency and academic demonstration guidelines for PlaceMate."
            />
          </Reveal>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-10 shadow-sm space-y-8">
              {doc.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                    {section.heading}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
                    {section.body}
                  </p>
                </section>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
                <Link
                  to={alternate.to}
                  className="text-sm font-semibold text-teal-700 hover:text-teal-800 transition-colors"
                >
                  {alternate.label}
                </Link>
                <Link
                  to="/"
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicLayout>
  );
}

export default LegalPage;
