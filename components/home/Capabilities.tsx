import SectionShell from "@/components/home/SectionShell";
import { differentiators, processPillars, responsibilityAreas } from "@/data/homepage";

export default function Capabilities() {
  return (
    <SectionShell
      id="capabilities"
      label="Capabilities"
      title="More than technical execution"
      intro="Most complex initiatives do not fail because nobody can write the code. They fail because business objectives, scope, product decisions, architecture, teams and execution are disconnected. My role is to connect those elements and keep them moving toward a working result."
    >
      <div className="content__block">
        <div className="positioning-pillars">
          {processPillars.map((pillar, index) => (
            <article
              key={pillar.title}
              className="positioning-pillar animate-in-up"
              data-delay={index * 120}
            >
              <p className="positioning-pillar__step">{pillar.step}</p>
              <h4>{pillar.title}</h4>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="content__block positioning-subsection">
        <div className="positioning-subsection__header animate-in-up">
          <p className="positioning-subsection__eyebrow">Areas of responsibility</p>
          <h3>Where companies bring me in</h3>
        </div>
        <div className="positioning-responsibilities">
          {responsibilityAreas.map((area, index) => (
            <article
              key={area.title}
              className="positioning-responsibility animate-in-up"
              data-delay={index * 120}
            >
              <h4>{area.title}</h4>
              <p className="positioning-responsibility__outcome">{area.outcome}</p>
              <ul>
                {area.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <div className="content__block positioning-subsection">
        <div className="positioning-subsection__header animate-in-up">
          <p className="positioning-subsection__eyebrow">Why work with me</p>
          <h3>Senior enough to lead. Technical enough to validate.</h3>
        </div>
        <div className="positioning-differentiators">
          {differentiators.map((item, index) => (
            <article
              key={item.title}
              className="positioning-differentiator animate-in-up"
              data-delay={index * 100}
            >
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
