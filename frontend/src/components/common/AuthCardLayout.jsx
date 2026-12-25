import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import Logo from "./Logo";

/**
 * Shared light-mode card layout for authentication and password recovery pages.
 */
function AuthCardLayout({ title, subtitle, error, message, footer, children }) {
  return (
    <div className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#f8f9fc] px-4 py-12 sm:px-6 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-sky-200/25 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Logo to="/" />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-teal-700 transition-colors"
          >
            <FaArrowLeft className="text-[10px]" aria-hidden="true" />
            Back to Home
          </Link>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-8 shadow-[0_12px_36px_rgba(15,23,42,0.06)]">
          <div className="text-center">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
            )}
          </div>

          {message && (
            <div
              role="status"
              className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-center text-sm text-emerald-700"
            >
              {message}
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <div className="mt-6">{children}</div>

          {footer && (
            <div className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AuthCardLayout;
