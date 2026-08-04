import SectionShell from "@/components/home/SectionShell";
import { approachSteps } from "@/data/homepage";

export default function Approach() {
  return (
    <SectionShell
      id="approach"
      label="Approach"
      title="Building solutions, not features."
      intro="I work best on initiatives where the path is not fully defined yet. The job is to understand the business context, determine what actually needs to be solved, create a practical plan and stay involved until it works in production."
    >
      <div className="content__block">
        <div className="positioning-approach">
          {approachSteps.map((step, index) => (
            <article
              key={step.step}
              className="positioning-approach__step animate-in-up"
              data-delay={index * 100}
            >
              <p className="positioning-approach__number">{step.step}</p>
              <div>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
