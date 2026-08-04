import type { ReactNode } from "react";
import RevealText from "@/components/animation/RevealText";

type SectionShellProps = {
  id: string;
  label: string;
  title: string;
  intro?: string;
  className?: string;
  headerClassName?: string;
  titleClassName?: string;
  introClassName?: string;
  footer?: ReactNode;
  children: ReactNode;
};

export default function SectionShell({
  id,
  label,
  title,
  intro,
  className = "",
  headerClassName = "section-grid-text-title",
  titleClassName = "",
  introClassName = "",
  footer,
  children,
}: SectionShellProps) {
  return (
    <section id={id} className={`inner inner-grid-bottom positioning-section ${className}`.trim()}>
      <div className="inner__wrapper">
        <div className="container-fluid p-0">
          <div className="row g-0">
            <div className="col-12 col-xl-2">
              <div className="inner__name">
                <div className="content__block name-block">
                  <span className="section-name icon-right animate-in-up">
                    <span className="section-name-caption">{label}</span>
                    <i className="ph ph-arrow-down-right" />
                  </span>
                </div>
              </div>
            </div>
            <div className="col-12 col-xl-8">
              <div className="inner__content">
                <div className={`content__block ${headerClassName}`.trim()}>
                  <div className="block__descr">
                    <RevealText
                      as="h2"
                      className={["positioning-section__title", "animate-in-up", titleClassName]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      {title}
                    </RevealText>
                    {intro ? (
                      <p
                        className={["positioning-section__intro", "animate-in-up", introClassName]
                          .filter(Boolean)
                          .join(" ")}
                      >
                        {intro}
                      </p>
                    ) : null}
                  </div>
                </div>
                {children}
              </div>
            </div>
            <div className="col-12 col-xl-2" />
          </div>
        </div>
      </div>
      {footer}
    </section>
  );
}
