import type { Metadata } from "next";
import Link from "next/link";
import GIBudImage from "@/components/GIBudImage";
import { portfolio } from "@/lib/portfolio";

const title = "Fixing inconsistent meal totals in GI Bud";
const description =
  "How I combined portion scaling, oil adjustments, and nutrition totals into one calculation path for GI Bud’s Flutter meal scanner.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work/gi-bud" },
};

export default function GiBudCaseStudy() {
  return (
    <article className="shell article-page">
      <Link className="text-link" href="/#projects">Back to selected work</Link>
      <header className="article-header">
        <h1>{title}</h1>
        <p>
          GI Bud lets users log a meal from a photo. The scanner can identify the
          food, but the nutrition total still depends on how the app estimates
          quantities and combines its data.
        </p>
      </header>

      <dl className="project-facts">
        <div><dt>Project</dt><dd>GI Bud at BabyCue</dd></div>
        <div><dt>My contribution</dt><dd>Flutter flow and nutrition calculations</dd></div>
        <div><dt>Release</dt><dd><a className="text-link" href={portfolio.playStore}>Google Play</a></dd></div>
      </dl>

      <div className="prose article-body">
        <h2>Where the totals diverged</h2>
        <p>
          The meal scanner combined image recognition with nutrition lookup. More
          than one path could scale a serving, and a value could be rounded before
          the complete meal was tallied. That made totals difficult to compare
          and explain.
        </p>

        <h2>One calculation from scan to food log</h2>
        <p>
          I consolidated the arithmetic in Dart. Food recognition and nutrition
          lookup produce the inputs. The calculation then handles portion sizes,
          adjusts for oil, and adds up the items before rounding for display.
          The result that appears on screen is the one saved to Firestore.
        </p>
        <ol className="pipeline" aria-label="Nutrition calculation steps">
          <li>Normalize nutrition data</li>
          <li>Scale portions and account for oil</li>
          <li>Add up the meal</li>
          <li>Display and save the result</li>
        </ol>

        <h2>What I checked</h2>
        <p>
          I tested portion scaling, oil adjustments, and totals through the same
          calculation path. A useful regression check is to compare the total
          shown after scanning with the value shown when the saved entry is
          reopened. The quantity estimate can vary with the photo, so the app
          presents the result as an estimate.
        </p>
        <figure className="article-figure">
          <GIBudImage />
          <figcaption>GI Bud’s Google Play feature graphic.</figcaption>
        </figure>
        <a className="text-link" href={portfolio.playStore}>See GI Bud on Google Play</a>
      </div>
    </article>
  );
}
