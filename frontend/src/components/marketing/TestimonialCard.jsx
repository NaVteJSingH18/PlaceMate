import { FaQuoteLeft } from "react-icons/fa";

/**
 * Feedback card that explicitly displays a demo/sample badge for transparency.
 */
function TestimonialCard({ quote, author, role, badge = "Sample feedback" }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <FaQuoteLeft className="text-teal-500 text-lg" aria-hidden="true" />
          <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-inset ring-amber-600/20">
            {badge}
          </span>
        </div>
        <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
          &ldquo;{quote}&rdquo;
        </p>
      </div>
      <div className="mt-5 pt-4 border-t border-slate-100">
        <p className="text-sm font-semibold text-slate-900">{author}</p>
        <p className="text-xs text-slate-500">{role}</p>
      </div>
    </article>
  );
}

export default TestimonialCard;
