import type { Metadata } from "next";
import Link from "next/link";
import GIBudImage from "@/components/GIBudImage";
import { portfolio } from "@/lib/portfolio";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="shell hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="location">Odisha, India</p>
          <h1 id="home-title">I build Flutter apps and take them to Google Play.</h1>
          <p>
            I’m Manas, a mobile engineer. At BabyCue, I built GI Bud’s Flutter app
            and worked on the APIs that turn meal photos into nutrition estimates.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/work/gi-bud">Read the GI Bud case study</Link>
            <Link className="text-link" href="/resume">View résumé</Link>
          </div>
        </div>
        <figure className="hero-figure">
          <GIBudImage eager />
          <figcaption>
            <strong>GI Bud</strong>
            <span>Gut wellness app for Android</span>
          </figcaption>
        </figure>
      </section>

      <section className="work-section" id="projects" aria-labelledby="work-title">
        <div className="shell">
          <h2 id="work-title">Selected work</h2>
          <article className="featured-project">
            <div>
              <h3><Link href="/work/gi-bud">Fixing inconsistent meal totals in GI Bud</Link></h3>
              <p>
                A meal photo could take different calculation paths and produce different totals.
                I brought portion scaling, oil adjustments, and nutrition totals into one pipeline.
              </p>
            </div>
            <div className="project-links">
              <Link className="text-link" href="/work/gi-bud">Read how I fixed it</Link>
              <a className="text-link" href={portfolio.playStore}>View on Google Play</a>
            </div>
          </article>
          <div className="project-index">
            <article className="project-row">
              <h3>Ikshana</h3>
              <p>
                I worked on the Flask backend for a project that analyzed satellite terrain
                using deep learning. Our team won at Smart India Hackathon 2023.
              </p>
              <a className="text-link" href={portfolio.ikshana}>View Ikshana code</a>
            </article>
            <article className="project-row">
              <h3>Leaf AgriApp</h3>
              <p>
                A Flutter farming app that explored on-device plant disease recognition
                and offline use.
              </p>
              <a className="text-link" href={portfolio.leaf}>View Leaf AgriApp code</a>
            </article>
          </div>
        </div>
      </section>

      <section className="shell about-section" id="about" aria-labelledby="about-title">
        <h2 id="about-title">About me</h2>
        <div className="prose">
          <p>
            I started at BabyCue by building the GI Bud prototype. As the app grew,
            my work expanded from Flutter screens and Firestore to Python APIs,
            production debugging, and Google Play releases.
          </p>
          <p>
            I like working on the problems between the phone and the backend,
            especially when a flaky request or inconsistent result can make an app
            harder to trust.
          </p>
          <Link className="text-link" href="/resume">See my experience</Link>
        </div>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <div className="shell contact-inner">
          <div>
            <h2 id="contact-title">Get in touch</h2>
            <p>For Flutter roles, mobile projects, or questions about my work.</p>
          </div>
          <div className="contact-links">
            <a className="button" href={`mailto:${portfolio.email}`}>Email me</a>
            <a className="text-link" href={portfolio.linkedin}>Message me on LinkedIn</a>
          </div>
        </div>
      </section>
    </>
  );
}
