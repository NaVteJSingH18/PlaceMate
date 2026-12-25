import { useId, useState } from "react";
import { FaChevronDown } from "react-icons/fa";

/**
 * Accessible accordion item for FAQs.
 */
function FAQItem({ question, answer, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-slate-900 hover:bg-slate-50/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-teal-600 transition-colors"
      >
        <span>{question}</span>
        <FaChevronDown
          aria-hidden="true"
          className={`shrink-0 text-sm text-slate-500 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-teal-600" : ""
          }`}
        />
      </button>
      {isOpen && (
        <div
          id={panelId}
          className="px-5 pb-4 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100"
        >
          {answer}
        </div>
      )}
    </div>
  );
}

export default FAQItem;
