import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaBookOpen, FaCheckCircle, FaClock, FaSearch } from "react-icons/fa";
import PublicLayout from "../components/marketing/PublicLayout";
import SectionHeader from "../components/marketing/SectionHeader";
import Reveal from "../components/marketing/Reveal";
import { useAuth } from "../context/AuthContext";
import { PLACEMENT_RESOURCES } from "../data/content";

const CATEGORIES = ["All", ...new Set(PLACEMENT_RESOURCES.map((item) => item.category))];

/**
 * Placement Preparation Resources page (Stage 3).
 */
function Resources() {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [expandedSlug, setExpandedSlug] = useState(PLACEMENT_RESOURCES[0]?.slug || "");

  const filteredResources = PLACEMENT_RESOURCES.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const search = query.trim().toLowerCase();
    const matchesQuery =
      !search ||
      item.title.toLowerCase().includes(search) ||
      item.summary.toLowerCase().includes(search) ||
      item.points.some((point) => point.toLowerCase().includes(search));
    return matchesCategory && matchesQuery;
  });

  return (
    <PublicLayout>
      {/* Header */}
      <section className="bg-gradient-to-b from-teal-50/80 via-[#f8f9fc] to-[#f8f9fc] pt-14 pb-10 sm:pt-20 sm:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Preparation Guides"
              title="Placement Preparation Resources"
              subtitle="Practical checklists and round-by-round guides to help B.Tech students prepare resumes, interviews, and project demos."
            />
          </Reveal>

          {/* Filter & Search Bar */}
          <div className="mx-auto mt-10 flex max-w-4xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter resources by category">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    selectedCategory === category
                      ? "bg-teal-600 text-white shadow-sm"
                      : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <FaSearch
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides..."
                aria-label="Search placement guides"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3.5 text-sm text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredResources.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredResources.map((guide, index) => {
                const isExpanded = expandedSlug === guide.slug;
                return (
                  <Reveal key={guide.slug} delay={index * 60}>
                    <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-sm hover:border-teal-200 transition-colors">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 ring-1 ring-inset ring-teal-600/20">
                            <FaBookOpen className="text-[11px]" aria-hidden="true" />
                            {guide.category}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                            <FaClock className="text-[11px]" aria-hidden="true" />
                            {guide.readTime}
                          </span>
                        </div>

                        <h2 className="mt-4 text-xl font-bold text-slate-900">
                          {guide.title}
                        </h2>
                        <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
                          {guide.summary}
                        </p>

                        {isExpanded && (
                          <div className="mt-5 rounded-xl border border-slate-100 bg-[#f8f9fc] p-4">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                              Actionable Checklist
                            </p>
                            <ul className="mt-3 space-y-2.5">
                              {guide.points.map((point) => (
                                <li
                                  key={point}
                                  className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                                >
                                  <FaCheckCircle
                                    className="mt-1 shrink-0 text-teal-600"
                                    aria-hidden="true"
                                  />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedSlug(isExpanded ? "" : guide.slug)
                          }
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800 transition-colors"
                        >
                          {isExpanded ? "Hide Checklist" : "Read Checklist"}
                          <FaArrowRight
                            className={`text-xs transition-transform ${
                              isExpanded ? "rotate-90" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        <span className="text-xs text-slate-400">
                          {guide.points.length} key points
                        </span>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <p className="text-base font-semibold text-slate-800">
                No matching placement guides found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try clearing your search or choosing another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setQuery("");
                }}
                className="mt-4 rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Readiness CTA */}
          <Reveal delay={100}>
            <div className="mt-14 rounded-3xl bg-[#0f172a] p-8 text-white sm:p-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-bold sm:text-2xl">
                  Ready to Upload Your Resume?
                </h3>
                <p className="mt-2 max-w-xl text-sm text-slate-300">
                  Update your CGPA, branch, technical skills, and PDF resume directly in your
                  PlaceMate student profile before applying to open campus drives.
                </p>
              </div>
              <Link
                to={user ? "/profile" : "/signup"}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-400 transition-colors"
              >
                {user ? "Update Profile" : "Create Student Account"}
                <FaArrowRight className="text-xs" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicLayout>
  );
}

export default Resources;
