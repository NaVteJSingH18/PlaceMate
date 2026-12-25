import { Link } from "react-router-dom";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import Logo from "../common/Logo";
import { FOOTER_COLUMNS, SITE_INFO } from "../../data/content";

/**
 * Multi-column site footer with university B.Tech project attribution.
 */
function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-6">
          {/* Column 1: Brand + Tagline */}
          <div className="lg:col-span-2">
            <Logo to="/" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              {SITE_INFO.tagline}
            </p>
            <p className="mt-3 max-w-sm text-xs text-slate-500">
              {SITE_INFO.studentProjectNote}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={SITE_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="PlaceMate GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-teal-500 hover:text-teal-600 transition-colors"
              >
                <FaGithub className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="PlaceMate LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-teal-500 hover:text-teal-600 transition-colors"
              >
                <FaLinkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${SITE_INFO.contactEmail}`}
                aria-label="Email PlaceMate"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-teal-500 hover:text-teal-600 transition-colors"
              >
                <FaEnvelope className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Columns 2-5: Navigation groups */}
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold text-slate-900">{column.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-slate-600 hover:text-teal-600 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs sm:text-sm text-slate-500">
            {SITE_INFO.universityCredit}
          </p>
          <p className="text-xs text-slate-400">
            React · Tailwind CSS · Express · MongoDB
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
