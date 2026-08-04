import SectionShell from "@/components/home/SectionShell";
import { technicalGroups } from "@/data/homepage";

export default function TechnicalDepth() {
  return (
    <SectionShell
      id="technical-depth"
      label="Technical depth"
      title="Depth meets execution."
      intro="The goal is not to be the best developer in the room. It is to understand enough to connect business, product, design, engineering and operations into one successful outcome."
    >
      <div className="content__block">
        <div className="positioning-technical-grid">
          {technicalGroups.map((group, index) => (
            <article
              key={group.title}
              className="positioning-technical-card animate-in-up"
              data-delay={index * 100}
            >
              <h4>{group.title}</h4>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
