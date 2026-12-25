import { useState } from "react";
import {
  FaCheckCircle,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaUniversity,
} from "react-icons/fa";
import PublicLayout from "../components/marketing/PublicLayout";
import SectionHeader from "../components/marketing/SectionHeader";
import Reveal from "../components/marketing/Reveal";
import { SITE_INFO } from "../data/content";

/**
 * Dedicated Contact page with inquiry form and project links (Stage 3).
 */
function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "General Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      topic: "General Inquiry",
      message: "",
    });
    setSubmitted(false);
    setError("");
  };

  return (
    <PublicLayout>
      <section className="bg-gradient-to-b from-teal-50/80 via-[#f8f9fc] to-[#f8f9fc] pt-14 pb-10 sm:pt-20 sm:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Get in Touch"
              title="Contact the PlaceMate Team"
              subtitle="Questions about the B.Tech placement portal, demo walkthroughs, or feedback? Send us a note."
            />
          </Reveal>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Contact Info Panel */}
            <div className="lg:col-span-5">
              <Reveal>
                <div className="h-full rounded-3xl bg-[#0f172a] p-7 sm:p-8 text-white shadow-sm">
                  <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-200 ring-1 ring-white/15">
                    Project Details
                  </span>
                  <h2 className="mt-4 text-2xl font-bold">PlaceMate Support &amp; Demo</h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {SITE_INFO.studentProjectNote}
                  </p>

                  <div className="mt-8 space-y-5">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                        <FaEnvelope aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Email
                        </p>
                        <a
                          href={`mailto:${SITE_INFO.contactEmail}`}
                          className="mt-0.5 block text-sm font-medium text-white hover:text-teal-300 transition-colors"
                        >
                          {SITE_INFO.contactEmail}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                        <FaUniversity aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          University
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-white">
                          Rayat Bahra Professional University
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Links
                    </p>
                    <div className="mt-3 flex gap-3">
                      <a
                        href={SITE_INFO.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
                      >
                        <FaGithub aria-hidden="true" />
                        GitHub
                      </a>
                      <a
                        href={SITE_INFO.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
                      >
                        <FaLinkedin aria-hidden="true" />
                        LinkedIn
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Inquiry Form */}
            <div className="lg:col-span-7">
              <Reveal delay={80}>
                <div className="rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-9 shadow-sm">
                  {submitted ? (
                    <div className="py-8 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                        <FaCheckCircle className="h-7 w-7" aria-hidden="true" />
                      </div>
                      <h2 className="mt-4 text-2xl font-bold text-slate-900">
                        Message Preview Recorded
                      </h2>
                      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                        Thanks, <span className="font-semibold text-slate-900">{formData.name}</span>!
                        Since this is a frontend project demo form, you can also email us directly at{" "}
                        <a
                          href={`mailto:${SITE_INFO.contactEmail}?subject=${encodeURIComponent(
                            `[PlaceMate] ${formData.topic}`
                          )}&body=${encodeURIComponent(formData.message)}`}
                          className="font-semibold text-teal-700 underline hover:text-teal-800"
                        >
                          {SITE_INFO.contactEmail}
                        </a>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="mt-6 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                      <div>
                        <h2 className="text-xl font-bold text-slate-900">Send an Inquiry</h2>
                        <p className="mt-1 text-sm text-slate-500">
                          Fill out the form below for project questions or demo requests.
                        </p>
                      </div>

                      {error && (
                        <div
                          role="alert"
                          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                          {error}
                        </div>
                      )}

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-sm font-medium text-slate-700 mb-1.5"
                          >
                            Full Name
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your name"
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-sm font-medium text-slate-700 mb-1.5"
                          >
                            Email Address
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-topic"
                          className="block text-sm font-medium text-slate-700 mb-1.5"
                        >
                          Topic
                        </label>
                        <select
                          id="contact-topic"
                          name="topic"
                          value={formData.topic}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                        >
                          <option value="General Inquiry">General Inquiry</option>
                          <option value="Demo Walkthrough">Demo Walkthrough</option>
                          <option value="Student Portal Feedback">Student Portal Feedback</option>
                          <option value="Placement Cell Collaboration">Placement Cell Collaboration</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-sm font-medium text-slate-700 mb-1.5"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={5}
                          required
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us how we can help..."
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                        />
                      </div>

                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 transition-colors sm:w-auto"
                      >
                        Submit Inquiry
                      </button>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

export default Contact;
