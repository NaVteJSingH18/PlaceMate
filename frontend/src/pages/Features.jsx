import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBuilding,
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
import Reveal from "../components/marketing/Reveal";
import { useAuth } from "../context/AuthContext";
import { CORE_FEATURES, HOW_IT_WORKS, TECH_STACK } from "../data/content";

const PILLAR_ICONS = {
  dashboards: <FaLayerGroup className="h-5 w-5" aria-hidden="true" />,
  drives: <FaBuilding className="h-5 w-5" aria-hidden="true" />,
  tracking: <FaClipboardList className="h-5 w-5" aria-hidden="true" />,
  reports: <FaDownload className="h-5 w-5" aria-hidden="true" />,
};

const ROLE_CAPABILITIES = [
  {
    capability: "Browse & filter active company drives",
    student: true,
    admin: true,
  },
  {
    capability: "Upload & manage cloud-hosted PDF resume",
    student: true,
    admin: false,
  },
  {
    capability: "Apply to drives & track 5 live stages",
    student: true,
    admin: true,
  },
  {
    capability: "Create, edit, and delete job postings",
    student: false,
    admin: true,
  },
  {
    capability: "Manage student roster & update applicant statuses",
    student: false,
    admin: true,
  },
  {
    capability: "Export placement records to CSV",
    student: false,
    admin: true,
  },
];

/**
 * Dedicated Features walkthrough page (Stage 3).
 */
function Features() {
  const { user } = useAuth();

  return (
    <PublicLayout>
      {/* Page Hero */}
      <section className="bg-gradient-to-b from-teal-50/80 via-[#f8f9fc] to-[#f8f9fc] pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Platform Features"
              title="Built for Structured Campus Placement Workflows"
              subtitle="Explore how PlaceMate connects student applications, company drive management, pipeline analytics, and one-click CSV reporting."
            />
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to={user ? "/dashboard" : "/signup"}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 transition-colors"
              >
                {user ? "Open Dashboard" : "Get Started"}
                <FaArrowRight className="text-xs" aria-hidden="true" />
              </Link>
              <Link
                to="/resources"
                className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Placement Resources
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Four Core Feature Pillars */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {CORE_FEATURES.map((feature, index) => (
            <Reveal key={feature.id} delay={index * 60}>
              <article className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-10 shadow-sm lg:grid-cols-12">
                <div className={`lg:col-span-7 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-700 ring-1 ring-inset ring-teal-600/20">
                    {feature.eyebrow}
                  </div>
                  <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    {feature.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {feature.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                        <FaCheckCircle className="mt-1 shrink-0 text-teal-600" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`lg:col-span-5 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="rounded-2xl border border-slate-200/80 bg-[#f8f9fc] p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-sm">
                        {PILLAR_ICONS[feature.id]}
                      </div>
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 border border-slate-200">
                        Module 0{index + 1}
                      </span>
                    </div>
                    <p className="mt-5 text-sm font-semibold text-slate-900">
                      Key Outcomes
                    </p>
                    <div className="mt-3 space-y-2">
                      {feature.highlights.map((highlight, idx) => (
                        <div
                          key={highlight}
                          className="flex items-center gap-3 rounded-xl bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700 border border-slate-100"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-[11px] font-bold text-teal-700">
                            {idx + 1}
                          </span>
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Role Comparison Matrix */}
      <section className="border-y border-slate-200/70 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Role Matrix"
              title="Student vs. Admin Capabilities"
              subtitle="Clean separation of permissions enforced across both API routes and frontend views."
            />
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="grid grid-cols-12 border-b border-slate-200 bg-slate-50 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                <div className="col-span-6 sm:col-span-8">Capability</div>
                <div className="col-span-3 sm:col-span-2 flex items-center justify-center gap-1.5">
                  <FaUserGraduate aria-hidden="true" className="text-teal-600" />
                  <span>Student</span>
                </div>
                <div className="col-span-3 sm:col-span-2 flex items-center justify-center gap-1.5">
                  <FaUserShield aria-hidden="true" className="text-slate-700" />
                  <span>Admin</span>
                </div>
              </div>
              <div className="divide-y divide-slate-100">
                {ROLE_CAPABILITIES.map((row) => (
                  <div
                    key={row.capability}
                    className="grid grid-cols-12 items-center px-5 py-4 text-sm text-slate-700"
                  >
                    <div className="col-span-6 sm:col-span-8 font-medium">{row.capability}</div>
                    <div className="col-span-3 sm:col-span-2 text-center">
                      {row.student ? (
                        <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                          Included
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </div>
                    <div className="col-span-3 sm:col-span-2 text-center">
                      {row.admin ? (
                        <span className="inline-flex rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700">
                          Included
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Workflow + Stack */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="End-to-End Flow"
              title="Three Steps from Signup to Selection"
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS.map((step, idx) => (
              <Reveal key={step.step} delay={idx * 70}>
                <FeatureCard
                  badge={`Step ${step.step}`}
                  title={step.title}
                  description={step.description}
                  className="h-full"
                />
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="mt-14 rounded-3xl bg-[#0f172a] p-8 text-white sm:p-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 className="text-xl font-bold sm:text-2xl">
                    Powered by MERN + Modern Tooling
                  </h3>
                  <p className="mt-2 max-w-xl text-sm text-slate-300">
                    Every feature connects to real Express REST endpoints, MongoDB schemas, JWT
                    authentication, Cloudinary resume uploads, and Nodemailer password recovery.
                  </p>
                </div>
                <Link
                  to={user ? "/dashboard" : "/signup"}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-400 transition-colors"
                >
                  {user ? "Go to Dashboard" : "Try the Portal"}
                  <FaArrowRight className="text-xs" aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {TECH_STACK.map((item) => (
                  <span
                    key={item.name}
                    className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100 ring-1 ring-white/10"
                  >
                    {item.name} · {item.role}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicLayout>
  );
}

export default Features;
