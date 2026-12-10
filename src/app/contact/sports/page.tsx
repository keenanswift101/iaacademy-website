import Link from "next/link";
import SportsEnquiryForm from "@/components/forms/SportsEnquiryForm";
import PageHero from "@/components/ui/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sports Enquiries | Innovative Academics Academy",
  description:
    "Ask our sports team about swimming, squash, rhythmic gymnastics, football and other sport at IA Academy in Windhoek.",
};

const helpTopics = [
  {
    title: "Joining a sport",
    description: "Find out which sports your child can take part in and how to get started.",
  },
  {
    title: "Training, fixtures and galas",
    description: "Ask about practice times, upcoming matches, galas and competitions.",
  },
  {
    title: "Results and achievements",
    description: "Share a learner's result so we can celebrate it with the school community.",
  },
  {
    title: "Student Spotlight nominations",
    description: "Know a learner who deserves recognition? Nominate them for a Spotlight feature.",
  },
];

const panelStyle = {
  background: "linear-gradient(135deg, rgba(94,0,129,0.10) 0%, rgba(240,192,64,0.07) 100%)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  border: "1px solid rgba(94,0,129,0.20)",
  boxShadow: "0 8px 32px rgba(94,0,129,0.10), inset 0 1px 0 rgba(255,255,255,0.55)",
} as const;

export default function SportsEnquiryPage() {
  return (
    <div>
      <PageHero
        label="Contact"
        title="Sports Enquiries"
        description="Questions about sport at IA Academy? Our sports team is happy to help with anything from joining a team to sharing a result."
        breadcrumb={[
          { label: "Contact", href: "/contact" },
          { label: "Sports Enquiries", href: "/contact/sports" },
        ]}
      />

      <section style={{ background: "var(--color-surface)" }} className="py-16 md:py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <SportsEnquiryForm />
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--color-primary)" }}>
                  How Our Sports Team Can Help
                </h2>
                <ul className="space-y-5">
                  {helpTopics.map((topic) => (
                    <li key={topic.title} className="flex items-start gap-4">
                      <span
                        className="w-3 h-3 rounded-full shrink-0 mt-1.5"
                        style={{ background: "var(--color-gold)" }}
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-semibold text-base mb-1" style={{ color: "var(--color-on-surface)" }}>
                          {topic.title}
                        </h3>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--color-on-surface)" }}>
                          {topic.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl p-6" style={panelStyle}>
                <h3 className="font-bold text-base mb-2" style={{ color: "var(--color-primary)" }}>
                  Prefer to Email?
                </h3>
                <p className="text-sm" style={{ color: "var(--color-on-surface)" }}>
                  Write to our sports team directly at{" "}
                  <a
                    href="mailto:sports@ia-academy.org"
                    className="font-semibold hover:underline focus-visible:ring-2"
                    style={{ color: "var(--color-primary)" }}
                  >
                    sports@ia-academy.org
                  </a>
                  .
                </p>
              </div>

              <div className="rounded-2xl p-6" style={panelStyle}>
                <h3 className="font-bold text-base mb-2" style={{ color: "var(--color-primary)" }}>
                  Our Learners in Action
                </h3>
                <p className="text-sm mb-4" style={{ color: "var(--color-on-surface)" }}>
                  See the swimmers, gymnasts and teams who have represented IA Academy.
                </p>
                <Link
                  href="/spotlight"
                  className="inline-block px-6 py-3 rounded-full font-semibold text-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2"
                  style={{ background: "var(--color-primary)", color: "#ffffff" }}
                >
                  View Student Spotlight
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
