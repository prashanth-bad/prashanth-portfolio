"use client";

import { useEffect, useRef, useState } from "react";
import { contactData } from "@/data/contactData";
import { CONTACT_LIMITS, validateContactFields } from "@/lib/contactValidation";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    topic: contactData.topicOptions[0],
    subject: "",
    message: "",
    website: "",
  });

  const formStartedAtRef = useRef<number | null>(null);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${contactData.email}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    const validation = validateContactFields(formState);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...validation.sanitized,
          website: formState.website,
          formStartedAt: formStartedAtRef.current,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.success) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitError(
          data.error ||
            `Unable to send your message right now. Please try again or email ${contactData.email}.`
        );
        return;
      }

      setSubmittedName(validation.sanitized.name);
      setSubmittedSuccess(true);
      setFormState({
        name: "",
        email: "",
        topic: contactData.topicOptions[0],
        subject: "",
        message: "",
        website: "",
      });
      formStartedAtRef.current = Date.now();
    } catch {
      setSubmitError(
        `Network error while sending your message. Please try again or email ${contactData.email} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
      {/* Section Header */}
      <div className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          05 / Contact
        </p>

        <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Let&apos;s build{" "}
          <span className="bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
            something intelligent
          </span>
          .
        </h2>

        <p className="mt-6 text-lg leading-8 text-zinc-400">
          {contactData.subheadline}
        </p>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        {/* Left Column: Direct Contact & Social Cards */}
        <div className="space-y-6 lg:col-span-5">
          <h3 className="text-2xl font-bold text-white">Direct Channels</h3>

          {/* Email Copy & Direct Mailto Card */}
          <div className="group rounded-3xl border border-cyan-400/30 bg-cyan-950/20 p-6 backdrop-blur-sm transition duration-300 hover:border-cyan-400/60">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Primary Contact
              </span>
              <span className="rounded-full bg-cyan-400/10 px-2.5 py-0.5 text-[10px] text-cyan-300">
                Email
              </span>
            </div>

            <a
              href={`mailto:${contactData.email}`}
              className="mt-3 block break-all text-lg font-bold text-white transition-colors hover:text-cyan-300"
            >
              {contactData.email}
            </a>

            <p className="mt-2 text-xs text-zinc-400">
              Best for project inquiries, career opportunities, and direct research discussions.
            </p>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 py-2.5 text-xs font-semibold text-cyan-300 transition-all hover:bg-cyan-400 hover:text-black"
              >
                {copied ? (
                  <>
                    <span className="text-emerald-400">✓</span>
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${contactData.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] py-2.5 text-xs font-semibold text-zinc-200 transition-all hover:border-cyan-400/40 hover:bg-white/10 hover:text-white"
              >
                <span>Open Mail App</span>
                <span>→</span>
              </a>
            </div>
          </div>

          {/* Profiles Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href={contactData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:border-cyan-400/30 hover:bg-white/[0.05]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-cyan-400">GitHub</span>
                <span className="text-xs text-zinc-500 transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
              <h5 className="mt-3 text-base font-bold text-white">
                github.com/prashanth-bad
              </h5>
              <p className="mt-1 text-[11px] text-zinc-400">
                Repositories &amp; Code
              </p>
            </a>

            <a
              href={contactData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:border-cyan-400/30 hover:bg-white/[0.05]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-cyan-400">LinkedIn</span>
                <span className="text-xs text-zinc-500 transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
              <h5 className="mt-3 text-base font-bold text-white">
                prashanth-g123
              </h5>
              <p className="mt-1 text-[11px] text-zinc-400">
                Professional Network
              </p>
            </a>
          </div>

          {/* Availability Card */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-xs text-zinc-400">
            <div className="flex items-center gap-2 font-semibold text-emerald-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span>Status &amp; Availability</span>
            </div>
            <p className="mt-2 text-zinc-300">
              {contactData.availabilityStatus}
            </p>
            <p className="mt-1 text-[11px] text-zinc-500">
              {contactData.preferredTimezone}
            </p>
          </div>
        </div>

        {/* Right Column: Contact Form UI */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm lg:col-span-7">
          <h3 className="text-2xl font-bold text-white">Send a Message</h3>
          <p className="mt-2 text-sm text-zinc-400">
            Fill in the details below to send an enquiry directly to my inbox.
          </p>

          {submittedSuccess ? (
            <div
              role="status"
              className="mt-8 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-8 text-center"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-xl font-bold text-emerald-400">
                ✓
              </div>
              <h4 className="mt-4 text-xl font-bold text-white">
                Message Sent Successfully
              </h4>
              <p className="mt-2 text-sm text-zinc-300">
                Thank you for reaching out, {submittedName}. Your enquiry has been delivered to{" "}
                <span className="font-mono text-cyan-300">{contactData.email}</span>, and I can reply directly to your email address.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedSuccess(false);
                  setSubmitError(null);
                  formStartedAtRef.current = Date.now();
                }}
                className="mt-6 rounded-full border border-white/15 px-6 py-2.5 text-xs font-semibold text-zinc-300 transition hover:bg-white/5 hover:text-white"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
              {/* Honeypot field hidden from human visitors */}
              <div aria-hidden="true" className="hidden">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formState.website}
                  onChange={(e) =>
                    setFormState({ ...formState, website: e.target.value })
                  }
                />
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                >
                  {submitError}
                </div>
              )}

              {/* Name & Email Row */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Your Name <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={CONTACT_LIMITS.nameMax}
                    disabled={isSubmitting}
                    value={formState.name}
                    onChange={(e) => {
                      setFormState({ ...formState, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: "" });
                    }}
                    placeholder="e.g. Alex Mercer"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-400 focus:bg-white/[0.08] disabled:opacity-60"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Email Address <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={CONTACT_LIMITS.emailMax}
                    disabled={isSubmitting}
                    value={formState.email}
                    onChange={(e) => {
                      setFormState({ ...formState, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: "" });
                    }}
                    placeholder="name@organization.com"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-400 focus:bg-white/[0.08] disabled:opacity-60"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Topic & Subject Row */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Topic / Interest
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    disabled={isSubmitting}
                    value={formState.topic}
                    onChange={(e) =>
                      setFormState({ ...formState, topic: e.target.value })
                    }
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#0c0c0c] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 disabled:opacity-60"
                  >
                    {contactData.topicOptions.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Subject <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    maxLength={CONTACT_LIMITS.subjectMax}
                    disabled={isSubmitting}
                    value={formState.subject}
                    onChange={(e) => {
                      setFormState({ ...formState, subject: e.target.value });
                      if (errors.subject) setErrors({ ...errors, subject: "" });
                    }}
                    placeholder="e.g. IoT Engineer Role / Research Question"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-400 focus:bg-white/[0.08] disabled:opacity-60"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                >
                  Message <span className="text-cyan-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  maxLength={CONTACT_LIMITS.messageMax}
                  disabled={isSubmitting}
                  value={formState.message}
                  onChange={(e) => {
                    setFormState({ ...formState, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: "" });
                  }}
                  placeholder="Describe your project, collaboration idea, or inquiry..."
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-400 focus:bg-white/[0.08] disabled:opacity-60"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full bg-cyan-400 py-4 text-center text-sm font-semibold text-black transition-all hover:bg-cyan-300 hover:shadow-[0_0_25px_rgba(34,211,238,0.3)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? "Sending Message..." : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
