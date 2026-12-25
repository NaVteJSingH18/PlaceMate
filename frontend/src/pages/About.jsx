import { Link } from "react-router-dom";
import { FaArrowRight, FaGraduationCap, FaLaptopCode, FaUsers } from "react-icons/fa";
import PublicLayout from "../components/marketing/PublicLayout";
import SectionHeader from "../components/marketing/SectionHeader";
import Reveal from "../components/marketing/Reveal";
import {
  HONEST_HIGHLIGHTS,
  SITE_INFO,
  TEAM_MEMBERS,
  TECH_STACK,
} from "../data/content";

/**
 * Dedicated About PlaceMate page (Stage 3).
 */
function About() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="bg-gradient-to-b from-teal-50/80 via-[#f8f9fc] to-[#f8f9fc] pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="About PlaceMate"
              title="A Student-Built Campus Placement Portal"
              subtitle={SITE_INFO.studentProjectNote}
            />
          </Reveal>

          {/* Project Story Card */}
          <Reveal delay={80}>
            <div className="mx-auto mt-12 max-w-4xl rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-10 shadow-sm">
              <div className="flex items-center gap-3 text-teal-700">
                <FaGraduationCap className="h-6 w-6" aria-hidden="true" />
                <span className="text-sm font-semibold uppercase tracking-wider">
                  Rayat Bahra Professional University · B.Tech Project
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
                Why We Built PlaceMate
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                During campus placement seasons, announcements often get buried in chat groups,
                student eligibility lists live across disconnected spreadsheets, and students lose
                track of which round they are in.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                PlaceMate brings students and Training &amp; Placement coordinators into one focused
                web application—combining role-based authentication, centralized job drives, live
                application stage tracking, cloud resume uploads, and CSV report generation.
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-4">
                {HONEST_HIGHLIGHTS.map((item) => (
                  <div key={item.label} className="rounded-xl bg-[#f8f9fc] p-3.5">
                    <dt className="text-xs font-medium text-slate-500">{item.label}</dt>
                    <dd className="mt-1 text-sm font-bold text-slate-900">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Project Team"
              title="The B.Tech Team Behind PlaceMate"
              subtitle="Designed and engineered as an academic full-stack software project."
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TEAM_MEMBERS.map((member, index) => (
              <Reveal key={`${member.name}-${index}`} delay={index * 70}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                      <FaUsers className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900">{member.name}</h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-teal-700">
                      {member.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{member.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Overview */}
      <section className="border-t border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-700 ring-1 ring-inset ring-teal-600/20">
                  <FaLaptopCode aria-hidden="true" />
                  Architecture
                </span>
                <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
                  Technology Stack Used
                </h2>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
              >
                Contact the Team
                <FaArrowRight className="text-xs" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {TECH_STACK.map((tech) => (
                <div
                  key={tech.name}
                  className="rounded-2xl border border-slate-200/80 bg-[#f8f9fc] p-4"
                >
                  <p className="text-base font-bold text-slate-900">{tech.name}</p>
                  <p className="mt-1 text-xs font-medium text-slate-500">{tech.role}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </PublicLayout>
  );
}

export default About;
