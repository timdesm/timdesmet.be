import SectionShell from "@/components/home/SectionShell";
import { engagementModels } from "@/data/homepage";

export default function EngagementModels() {
  return (
    <SectionShell
      id="engagements"
      label="Engagement models"
      title="Flexible role. Maximum impact."
      intro="The best fit is usually an initiative that needs senior direction and delivery responsibility, whether that is project-based, fractional or focused on a critical problem."
    >
      <div className="content__block">
        <div className="positioning-engagements">
          {engagementModels.map((model, index) => (
            <article
              key={model.title}
              className="positioning-engagement animate-in-up"
              data-delay={index * 100}
            >
              <h4>{model.title}</h4>
              <p>{model.description}</p>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
