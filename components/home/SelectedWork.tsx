"use client";

import StackCards from "@/components/animation/StackCards";
import CaseStudyDialog from "@/components/home/CaseStudyDialog";
import SectionShell from "@/components/home/SectionShell";
import { caseStudies, type CaseStudy } from "@/data/homepage";
import Image from "next/image";
import React from "react";

function WorkStackCard({
  study,
  onOpen,
}: {
  study: CaseStudy;
  onOpen: () => void;
}) {
  return (
    <article className="positioning-work-card">
      <div className="positioning-work-card__media">
        {study.image ? (
          <Image
            src={study.image.src}
            alt={study.image.alt}
            width={study.image.width}
            height={study.image.height}
            className="positioning-work-card__image"
          />
        ) : (
          <div className="positioning-work-card__placeholder">
            <span>{study.category}</span>
            <strong>{study.shortTitle}</strong>
            <p>{study.headline}</p>
          </div>
        )}
      </div>

      <div className="positioning-work-card__content">
        <div className="positioning-work-card__header">
          <h3>{study.title}</h3>
          <p className="positioning-work-card__headline">{study.headline}</p>
        </div>

        <dl className="positioning-work-card__details">
          <div>
            <dt className="tagline-chapter">Challenge</dt>
            <dd>{study.challenge}</dd>
          </div>
          <div>
            <dt className="tagline-chapter">Role</dt>
            <dd>{study.responsibility}</dd>
          </div>
          <div>
            <dt className="tagline-chapter">Outcome</dt>
            <dd>{study.outcome}</dd>
          </div>
        </dl>

        <div className="positioning-work-card__footer">
          {study.confidentialityNote ? (
            <p className="positioning-case__note">{study.confidentialityNote}</p>
          ) : null}

          <div className="positioning-work-card__actions">
            <button type="button" className="positioning-work-card__open" onClick={onOpen}>
              View full case
              <i className="ph ph-arrow-up-right" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function SupportingCaseCard({
  study,
  onOpen,
}: {
  study: CaseStudy;
  onOpen: () => void;
}) {
  return (
    <article className="positioning-work-support-card animate-in-up">
      <button
        type="button"
        className="positioning-work-support-card__trigger"
        onClick={onOpen}
        aria-haspopup="dialog"
        aria-label={`View the full case study for ${study.title}`}
      >
        <div className="positioning-work-support-card__body">
          <h4>{study.title}</h4>
          <p className="positioning-work-support-card__headline">{study.headline}</p>

          <div className="positioning-work-support-card__details">
            <div>
              <p className="tagline-chapter">Role</p>
              <p className="positioning-work-support-card__text">{study.responsibility}</p>
            </div>
            <div>
              <p className="tagline-chapter">Outcome</p>
              <p className="positioning-work-support-card__text">{study.outcome}</p>
            </div>
          </div>

          {study.confidentialityNote ? (
            <p className="positioning-case__note">{study.confidentialityNote}</p>
          ) : null}
        </div>
      </button>

      <div className="positioning-work-support-card__footer">
        <button type="button" className="positioning-work-support-card__open" onClick={onOpen}>
          View full case
          <i className="ph ph-arrow-up-right" />
        </button>

        {study.externalLink ? (
          <a href={study.externalLink} target="_blank" rel="noreferrer" className="positioning-link">
            Visit related site
            <i className="ph ph-arrow-up-right" />
          </a>
        ) : null}
      </div>
    </article>
  );
}

export default function SelectedWork() {
  const featured = caseStudies.filter((study) => study.featured);
  const supporting = caseStudies.filter((study) => !study.featured);
  const [activeCaseIndex, setActiveCaseIndex] = React.useState<number | null>(null);

  const openCase = React.useCallback((study: CaseStudy) => {
    const index = caseStudies.indexOf(study);

    if (index >= 0) {
      setActiveCaseIndex(index);
    }
  }, []);

  const handleCloseDialog = React.useCallback(() => {
    setActiveCaseIndex(null);
  }, []);

  const handleNavigateDialog = React.useCallback((direction: -1 | 1) => {
    setActiveCaseIndex((currentIndex) => {
      if (currentIndex === null || caseStudies.length === 0) {
        return currentIndex;
      }

      return (currentIndex + direction + caseStudies.length) % caseStudies.length;
    });
  }, []);

  return (
    <SectionShell
      id="work"
      label="Selected work"
      title="Complex ideas. Delivered."
      intro="These examples are not presented as isolated design or development projects. Each one shows a broader combination of product thinking, technical decisions, operational ownership and delivery responsibility."
      className="positioning-work"
    >
      <div className="content__block">
        <StackCards
          className="stack-wrapper positioning-work-wrapper"
          stackName="positioning-work-stack"
          durationMul={0.85}
          initialDelay={100}
          disabledBelow={992}
          startOffset={88}
        >
          {featured.map((study) => (
            <div key={study.title} className="positioning-work-stack__inner">
              <WorkStackCard study={study} onOpen={() => openCase(study)} />
            </div>
          ))}
        </StackCards>
      </div>

      {supporting.length > 0 ? (
        <div className="content__block positioning-subsection">
          <div className="positioning-subsection__header animate-in-up">
            <p className="positioning-subsection__eyebrow">Additional evidence</p>
            <h3>Broader project examples</h3>
          </div>
          <div className="positioning-work-support-grid">
            {supporting.map((study) => (
              <SupportingCaseCard key={study.title} study={study} onOpen={() => openCase(study)} />
            ))}
          </div>
        </div>
      ) : null}

      <CaseStudyDialog
        studies={caseStudies}
        activeIndex={activeCaseIndex}
        onClose={handleCloseDialog}
        onNavigate={handleNavigateDialog}
      />
    </SectionShell>
  );
}
