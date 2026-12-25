/**
 * Reusable card for highlighting a feature, workflow step, or guide preview.
 */
function FeatureCard({ icon, badge, title, description, footer, className = "" }) {
  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-teal-200 transition-all duration-200 ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          {icon && (
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-colors">
              {icon}
            </div>
          )}
          {badge && (
            <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
              {badge}
            </span>
          )}
        </div>
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
          {description}
        </p>
      </div>
      {footer && <div className="mt-5 pt-4 border-t border-slate-100">{footer}</div>}
    </article>
  );
}

export default FeatureCard;
