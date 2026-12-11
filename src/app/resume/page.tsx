import type { Metadata } from "next";
import { portfolio } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Flutter and mobile engineering experience of Manas Ranjan Sethi.",
  alternates: { canonical: "/resume" },
};

export default function Resume() {
  return (
    <article className="shell article-page resume-page">
      <header className="article-header">
        <h1>{portfolio.name}</h1>
        <p>Flutter / Mobile Engineer based in Odisha, India</p>
        <a className="text-link" href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
      </header>
      <div className="prose article-body">
        <section aria-labelledby="resume-experience">
          <h2 id="resume-experience">Experience</h2>
          <h3>Mobile Application Engineer · BabyCue Private Limited</h3>
          <p className="muted">May 2025 – present</p>
          <p>
            Developed and shipped features for GI Bud using Flutter, Firebase,
            Python, and Cloud Run. Worked on onboarding, assessment and reporting,
            payment flows, and the meal-scanning nutrition pipeline.
          </p>
          <h3>Software Engineer · Sallet IT Soft Private Limited</h3>
          <p className="muted">February – May 2025</p>
          <p>Maintained Flutter applications and refactored existing modules.</p>
          <h3>Mobile Application Developer Intern · BabyCue Private Limited</h3>
          <p className="muted">October 2024 – January 2025</p>
          <p>Built the GI Bud MVP with Flutter, GetX, and Firestore.</p>
        </section>
        <section aria-labelledby="resume-tools">
          <h2 id="resume-tools">Technical skills</h2>
          <p>Flutter, Dart, Firebase, REST APIs, Python, Flask, Cloud Run, GitHub Actions, and Razorpay.</p>
        </section>
        <section aria-labelledby="resume-award">
          <h2 id="resume-award">Recognition</h2>
          <p>Smart India Hackathon 2023 team winner for Ikshana, a satellite terrain analysis project.</p>
        </section>
      </div>
    </article>
  );
}
