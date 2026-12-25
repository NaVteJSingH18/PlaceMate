import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBuilding,
  FaChartBar,
  FaCheckCircle,
  FaClipboardList,
  FaDownload,
  FaLayerGroup,
  FaUserGraduate,
  FaUserShield,
} from "react-icons/fa";
import PublicLayout from "../components/marketing/PublicLayout";
import SectionHeader from "../components/marketing/SectionHeader";
import FeatureCard from "../components/marketing/FeatureCard";
import TestimonialCard from "../components/marketing/TestimonialCard";
import FAQItem from "../components/marketing/FAQItem";
import Reveal from "../components/marketing/Reveal";
import { useAuth } from "../context/AuthContext";
import {
  CORE_FEATURES,
  FAQ_ITEMS,
  HONEST_HIGHLIGHTS,
  HOW_IT_WORKS,
  SAMPLE_FEEDBACK,
  TECH_STACK,
} from "../data/content";

const STEP_ICONS = [
  <FaUserGraduate key="profile" className="h-5 w-5" aria-hidden="true" />,
  <FaBuilding key="drives" className="h-5 w-5" aria-hidden="true" />,
  <FaChartBar key="insights" className="h-5 w-5" aria-hidden="true" />,
];

const FEATURE_ICONS = {
  dashboards: <FaLayerGroup className="h-5 w-5" aria-hidden="true" />,
  drives: <FaBuilding className="h-5 w-5" aria-hidden="true" />,
  tracking: <FaClipboardList className="h-5 w-5" aria-hidden="true" />,
  reports: <FaDownload className="h-5 w-5" aria-hidden="true" />,
};

const PREVIEW_STAGES = [
  { label: "Applied", count: 14, color: "bg-sky-50 text-sky-700 ring-sky-200" },
  { label: "Shortlisted", count: 6, color: "bg-indigo-50 text-indigo-700 ring-indigo-200" },
  { label: "Interview", count: 4, color: "bg-amber-50 text-amber-700 ring-amber-200" },
  { label: "Selected", count: 2, color: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
];

const PREVIEW_DRIVES = [
  {
    company: "CloudScale Labs",
    role: "Associate Software Engineer",
    type: "Full-Time",
    packageText: "8.5 LPA",
    status: "Open",
  },
  {
    company: "DataPulse Systems",
    role: "Backend Intern (Node.js)",
    type: "Internship",
    packageText: "30k / mo",
    status: "Shortlisted",
  },
  {
    company: "FinEdge Analytics",
    role: "Frontend Developer",
    type: "Full-Time",
    packageText: "7.2 LPA",
    status: "Interview",
  },
];

/**
 * Public landing page (Stage 2).
 */
function Home() {
  const { user } = useAuth();

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-50/80 via-[#f8f9fc] to-[#f8f9fc] pt-12 pb-16 sm:pt-18 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-sky-200/25 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-700 ring-1 ring-inset ring-teal-600/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                  Campus Placement Portal
                </span>

                <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
                  Manage Campus Drives, Applications, and Analytics in{" "}
                  <span className="text-teal-600">One Place</span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  PlaceMate replaces scattered PDFs and spreadsheets with a structured placement
                  portal for students and Training &amp; Placement coordinators.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    to={user ? "/dashboard" : "/signup"}
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md shadow-teal-600/20 hover:bg-teal-700 transition-colors"
                  >
                    {user ? "Open Dashboard" : "Get Started"}
                    <FaArrowRight className="text-xs" aria-hidden="true" />
                  </Link>
                  <Link
                    to={user ? "/companies" : "/features"}
                    className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    {user ? "Browse Drives" : "Explore Features"}
                  </Link>
                  {!user && (
                    <Link
                      to="/login"
                      className="px-2 py-2 text-sm font-semibold text-teal-700 hover:text-teal-800 transition-colors"
                    >
                      Already registered? Log in
                    </Link>
                  )}
                </div>

                {/* Honest Highlights Strip */}
                <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200/80 pt-7 sm:grid-cols-4">
                  {HONEST_HIGHLIGHTS.map((item) => (
                    <div key={item.label}>
                      <dt className="text-xs font-medium text-slate-500">{item.label}</dt>
                      <dd className="mt-1 text-sm font-bold text-slate-900">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            {/* Right Interactive-style Portal Preview */}
            <div className="lg:col-span-6">
              <Reveal delay={120}>
                <div className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
                  {/* Mock Browser Top Bar */}
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      <span className="ml-2 text-xs font-semibold text-slate-400">
                        PlaceMate Workspace Preview
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Active Season
                    </span>
                  </div>

                  {/* Mini Dark Hero Strip matching Dashboard */}
                  <div className="mt-4 rounded-2xl bg-[#0f172a] p-4 sm:p-5 text-white">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-300">
                          Student &amp; Coordinator Views
                        </p>
                        <p className="mt-1 text-lg font-bold">
                          Placement Drive &amp; Pipeline Overview
                        </p>
                      </div>
                      <span className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-teal-100 ring-1 ring-white/15">
                        CSV Export Ready
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {PREVIEW_STAGES.map((stage) => (
                        <div
                          key={stage.label}
                          className="rounded-xl bg-white/5 px-3 py-2.5 ring-1 ring-white/10"
                        >
                          <p className="text-[11px] text-slate-300">{stage.label}</p>
                          <p className="mt-0.5 text-lg font-extrabold text-white">{stage.count}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sample Drives Table Preview */}
                  <div className="mt-4 space-y-2.5">
                    {PREVIEW_DRIVES.map((drive) => (
                      <div
                        key={drive.company}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{drive.role}</p>
                          <p className="text-xs text-slate-500">
                            {drive.company} · {drive.type} · {drive.packageText}
                          </p>
                        </div>
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${
                            drive.status === "Open"
                              ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                              : drive.status === "Shortlisted"
                              ? "bg-indigo-50 text-indigo-700 ring-indigo-200"
                              : "bg-amber-50 text-amber-700 ring-amber-200"
                          }`}
                        >
                          {drive.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Role Split Highlights */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Two Focused Roles"
              title="Built for Both Students and Placement Cells"
              subtitle="Every user gets a tailored workspace backed by role-based JWT authentication."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Reveal delay={60}>
              <div className="h-full rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-8 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                    <FaUserGraduate className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                      Student Portal
                    </span>
                    <h3 className="text-xl font-bold text-slate-900">
                      Discover Drives &amp; Track Progress
                    </h3>
                  </div>
                </div>
                <ul className="mt-6 space-y-3 text-sm sm:text-base text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <FaCheckCircle className="mt-1 shrink-0 text-teal-600" aria-hidden="true" />
                    <span>Maintain branch, CGPA, skills, and a cloud-hosted PDF resume in your profile.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <FaCheckCircle className="mt-1 shrink-0 text-teal-600" aria-hidden="true" />
                    <span>Filter active full-time and internship drives with full eligibility details.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <FaCheckCircle className="mt-1 shrink-0 text-teal-600" aria-hidden="true" />
                    <span>Apply in one click and follow live stage updates from Applied to Selected.</span>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="h-full rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-8 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0f172a] text-teal-300">
                    <FaUserShield className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Admin / Coordinator Panel
                    </span>
                    <h3 className="text-xl font-bold text-slate-900">
                      Run Campus Drives &amp; Export Reports
                    </h3>
                  </div>
                </div>
                <ul className="mt-6 space-y-3 text-sm sm:text-base text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <FaCheckCircle className="mt-1 shrink-0 text-teal-600" aria-hidden="true" />
                    <span>Post, edit, and close company job drives with package, criteria, and deadlines.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <FaCheckCircle className="mt-1 shrink-0 text-teal-600" aria-hidden="true" />
                    <span>Manage the student roster and update applicant stages across 5 pipeline states.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <FaCheckCircle className="mt-1 shrink-0 text-teal-600" aria-hidden="true" />
                    <span>Monitor Recharts pipeline analytics and export placement CSV reports in one click.</span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-slate-200/70 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Workflow"
              title="How PlaceMate Works"
              subtitle="A clear three-step flow from student onboarding to final placement reporting."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 80}>
                <FeatureCard
                  icon={STEP_ICONS[idx]}
                  badge={`Step ${item.step}`}
                  title={item.title}
                  description={item.description}
                  className="h-full"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Core Capabilities"
              title="Everything Needed for Campus Placement Season"
              subtitle="Purpose-built modules designed around real student and coordinator workflows."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CORE_FEATURES.map((feature, idx) => (
              <Reveal key={feature.id} delay={idx * 70}>
                <FeatureCard
                  icon={FEATURE_ICONS[feature.id]}
                  badge={feature.eyebrow}
                  title={feature.title}
                  description={feature.description}
                  className="h-full"
                  footer={
                    <ul className="space-y-2">
                      {feature.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-600"
                        >
                          <FaCheckCircle
                            className="mt-0.5 shrink-0 text-teal-600"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  }
                />
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/features"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-teal-500 hover:text-teal-700 transition-colors"
            >
              See Full Feature Walkthrough
              <FaArrowRight className="text-xs" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tech Stack Strip */}
      <section className="border-y border-slate-200/70 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-500">
              Built With a Modern Full-Stack Architecture
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
              {TECH_STACK.map((tech) => (
                <div
                  key={tech.name}
                  className="rounded-xl border border-slate-200/80 bg-[#f8f9fc] px-3 py-3 text-center"
                >
                  <p className="text-sm font-bold text-slate-900">{tech.name}</p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-500">{tech.role}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sample Feedback */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Demo Perspectives"
              title="Designed Around Real Campus Feedback"
              subtitle="Sample reactions illustrating how students and coordinators use PlaceMate during placement drives."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SAMPLE_FEEDBACK.map((item, idx) => (
              <Reveal key={item.author} delay={idx * 80}>
                <TestimonialCard
                  quote={item.quote}
                  author={item.author}
                  role={item.role}
                  badge={item.badge}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="border-t border-slate-200/70 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Questions"
              title="Frequently Asked Questions"
              subtitle="Quick answers about roles, security, and project scope."
            />
          </Reveal>

          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.slice(0, 3).map((item, idx) => (
              <FAQItem
                key={item.question}
                question={item.question}
                answer={item.answer}
                defaultOpen={idx === 0}
              />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800 transition-colors"
            >
              View all FAQs
              <FaArrowRight className="text-xs" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-[#0f172a] px-6 py-12 text-center text-white shadow-[0_12px_36px_rgba(15,23,42,0.16)] sm:px-12 sm:py-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 right-10 h-64 w-64 rounded-full bg-teal-500/20 blur-3xl"
              />
              <div className="relative mx-auto max-w-2xl">
                <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-200 ring-1 ring-white/15">
                  Ready to Explore PlaceMate?
                </span>
                <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-4xl">
                  Start Managing Your Campus Placement Journey
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  Create a student or coordinator account to explore live dashboards, company
                  drives, application pipelines, and CSV reporting.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <Link
                    to={user ? "/dashboard" : "/signup"}
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-teal-400 transition-colors"
                  >
                    {user ? "Go to Dashboard" : "Create Account"}
                    <FaArrowRight className="text-xs" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/resources"
                    className="inline-flex items-center rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-white/10 transition-colors"
                  >
                    Placement Guides
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicLayout>
  );
}

export default Home;
