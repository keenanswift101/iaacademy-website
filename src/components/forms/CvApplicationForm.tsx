"use client";

import { useState } from "react";

const inputStyle = {
  borderColor: "rgba(94,0,129,0.20)",
  color: "var(--color-on-surface)",
} as const;

const inputClass =
  "w-full rounded-xl px-4 py-3 text-sm border outline-none focus:ring-2";

const labelStyle = { color: "var(--color-on-surface)" } as const;

// Netlify Forms caps a whole submission at 8 MB; 5 MB for the CV leaves room for the text fields.
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [".pdf", ".docx"];

function validate(data: FormData): string | null {
  const name = String(data.get("name") ?? "").trim();
  const position = String(data.get("position") ?? "");
  const email = String(data.get("email") ?? "").trim();
  const file = data.get("cv_file");

  if (!name) return "Please enter your full name.";
  if (!position) return "Please select the position you are applying for.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Please enter a valid email address.";
  if (!(file instanceof File) || file.size === 0) return "Please attach your CV.";

  const lower = file.name.toLowerCase();
  if (!ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
    return "Your CV must be a PDF or DOCX file.";
  }
  if (file.size > MAX_FILE_BYTES) return "Your CV must be 5 MB or smaller.";
  return null;
}

export default function CvApplicationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    const problem = validate(data);
    if (problem) {
      setError(problem);
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      // No Content-Type header: the browser must set multipart/form-data with its own boundary,
      // otherwise Netlify cannot read the attached file.
      const res = await fetch("/netlify-forms.html", { method: "POST", body: data });
      if (!res.ok) throw new Error(`Form submission failed with status ${res.status}`);
      setSubmitted(true);
    } catch {
      setError(
        "Sorry, your application could not be sent. Please try again, or email your CV to principal@ia-academy.org.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-6 py-6 text-center">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: "var(--color-primary)" }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-2" style={{ color: "var(--color-primary)" }}>
            Application Received!
          </h3>
          <p className="text-sm" style={{ color: "var(--color-on-surface)" }}>
            Thank you for your interest in joining IA Academy. We keep every CV on file and will
            be in touch when a suitable role opens.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      className="space-y-4"
      name="cv-application"
      encType="multipart/form-data"
      onSubmit={handleSubmit}
      noValidate
    >
      <input type="hidden" name="form-name" value="cv-application" />
      {/* Honeypot: hidden from people, filled in by bots; Netlify discards submissions that use it. */}
      <p className="hidden" aria-hidden="true">
        <label>
          Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cv-name" className="block text-sm font-semibold mb-1" style={labelStyle}>
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input id="cv-name" name="name" type="text" required autoComplete="name"
            className={inputClass} style={inputStyle} placeholder="Your full name" />
        </div>
        <div>
          <label htmlFor="cv-position" className="block text-sm font-semibold mb-1" style={labelStyle}>
            Position Applying For <span aria-hidden="true">*</span>
          </label>
          <select id="cv-position" name="position" required className={inputClass} style={inputStyle}>
            <option value="">Select role…</option>
            <option value="primary-teacher">Primary Phase Teacher (Grade R–3)</option>
            <option value="junior-primary-teacher">Junior Primary Teacher (Grade 4–7)</option>
            <option value="high-school-teacher">High School Teacher (Grade 8–12)</option>
            <option value="learning-support">Learning Support Specialist</option>
            <option value="admin">Administrative / Office Staff</option>
            <option value="aftercare">Aftercare Supervisor</option>
            <option value="other">Other / Speculative</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cv-email" className="block text-sm font-semibold mb-1" style={labelStyle}>
            Email Address <span aria-hidden="true">*</span>
          </label>
          <input id="cv-email" name="email" type="email" required autoComplete="email"
            className={inputClass} style={inputStyle} placeholder="you@example.com" />
        </div>
        <div>
          <label htmlFor="cv-phone" className="block text-sm font-semibold mb-1" style={labelStyle}>
            Phone Number
          </label>
          <input id="cv-phone" name="phone" type="tel" autoComplete="tel"
            className={inputClass} style={inputStyle} placeholder="+264 XX XXX XXXX" />
        </div>
      </div>

      <div>
        <label htmlFor="cv-message" className="block text-sm font-semibold mb-1" style={labelStyle}>
          Cover Letter / Message{" "}
          <span className="font-normal text-xs" style={{ color: "rgba(26,28,30,0.55)" }}>
            (optional but encouraged)
          </span>
        </label>
        <textarea id="cv-message" name="message" rows={4}
          className={`${inputClass} resize-y`} style={inputStyle}
          placeholder="Tell us a little about yourself, your experience with learners who have learning differences, and why IA Academy interests you." />
      </div>

      {/* CV file upload */}
      <div>
        <label htmlFor="cv-file" className="block text-sm font-semibold mb-1" style={labelStyle}>
          Upload CV <span aria-hidden="true">*</span>
          <span className="font-normal text-xs ml-1" style={{ color: "rgba(26,28,30,0.55)" }}>
            PDF or DOCX, max 5 MB
          </span>
        </label>
        <div
          className="rounded-xl border-2 border-dashed px-6 py-8 text-center cursor-pointer transition-colors"
          style={{ borderColor: "rgba(94,0,129,0.20)" }}
        >
          <input
            id="cv-file"
            name="cv_file"
            type="file"
            accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            required
            className="sr-only"
            aria-describedby="cv-file-hint"
            onChange={(e) => setFileName(e.currentTarget.files?.[0]?.name ?? null)}
          />
          <label htmlFor="cv-file" className="cursor-pointer flex flex-col items-center gap-2">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
              className="w-8 h-8" style={{ color: "var(--color-primary)" }} aria-hidden="true">
              <path d="M12 16V4m0 0L8 8m4-4l4 4M4 20h16" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-sm font-semibold break-all" style={{ color: "var(--color-primary)" }}>
              {fileName ?? "Click to upload your CV"}
            </span>
            <span id="cv-file-hint" className="text-xs" style={{ color: "rgba(26,28,30,0.55)" }}>
              {fileName ? "Click to choose a different file" : "PDF or DOCX only – maximum file size 5 MB"}
            </span>
          </label>
        </div>
      </div>

      {error && (
        <p role="alert" className="text-sm rounded-xl px-4 py-3"
          style={{ background: "rgba(179,38,30,0.08)", color: "#b3261e" }}>
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3 rounded-full font-semibold text-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 disabled:opacity-60"
        style={{ background: "var(--color-primary)", color: "#ffffff" }}
      >
        {submitting ? "Sending…" : "Submit Application"}
      </button>
      <p className="text-xs text-center" style={{ color: "rgba(26,28,30,0.55)" }}>
        Your personal information is handled in accordance with
        Namibia&apos;s data protection standards. We will not share
        your details without your consent.
      </p>
    </form>
  );
}
