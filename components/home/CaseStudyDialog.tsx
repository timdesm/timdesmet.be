"use client";

import type { CaseStudy } from "@/data/homepage";
import Image from "next/image";
import React from "react";
import { createPortal } from "react-dom";

type CaseStudyDialogProps = {
  studies: CaseStudy[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
};

export default function CaseStudyDialog({
  studies,
  activeIndex,
  onClose,
  onNavigate,
}: CaseStudyDialogProps) {
  const [mounted, setMounted] = React.useState(false);
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);

  const study = activeIndex === null ? null : studies[activeIndex];

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (!study) return;

    const body = document.body;
    const previousOverflow = body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (studies.length > 1 && event.key === "ArrowLeft") {
        onNavigate(-1);
      }

      if (studies.length > 1 && event.key === "ArrowRight") {
        onNavigate(1);
      }
    };

    body.style.overflow = "hidden";
    body.classList.add("positioning-case-dialog-open");
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      body.style.overflow = previousOverflow;
      body.classList.remove("positioning-case-dialog-open");
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [study, studies.length, onClose, onNavigate]);

  if (!mounted || !study || activeIndex === null) {
    return null;
  }

  return createPortal(
    <div
      className="positioning-case-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-dialog-title"
      onClick={onClose}
    >
      <div className="positioning-case-dialog__viewport" data-lenis-prevent>
        <div className="positioning-case-dialog__panel" onClick={(event) => event.stopPropagation()}>
          <div className="positioning-case-dialog__topbar">
            <div className="positioning-case-dialog__status">
              <p className="positioning-case-dialog__count">
                {String(activeIndex + 1).padStart(2, "0")} / {String(studies.length).padStart(2, "0")}
              </p>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              className="positioning-case-dialog__close"
              onClick={onClose}
            >
              Close case
              <i className="ph ph-x" />
            </button>
          </div>

          <div className="positioning-case-dialog__content">
            <header className="positioning-case-dialog__hero">
              <div className="positioning-case-dialog__hero-main">
                <h3 id="case-study-dialog-title" className="positioning-case-dialog__title">
                  {study.title}
                </h3>
                <p className="positioning-case-dialog__headline">{study.headline}</p>

                {study.image ? (
                    <div className="positioning-case-dialog__media">
                      <Image
                          src={study.image.src}
                          alt={study.image.alt}
                          width={study.image.width}
                          height={study.image.height}
                          className="positioning-case-dialog__image"
                      />
                    </div>
                ) : null}
              </div>

              <div className="positioning-case-dialog__hero-side">
                <p className="tagline-chapter">Capabilities involved</p>
                <ul className="positioning-case-dialog__capabilities">
                  {study.capabilities.map((capability) => (
                    <li key={capability}>{capability}</li>
                  ))}
                </ul>
              </div>
            </header>

            <div className="positioning-case-dialog__grid">
              <article className="positioning-case-dialog__section">
                <p className="tagline-chapter">Challenge</p>
                <p>{study.challenge}</p>
              </article>

              <article className="positioning-case-dialog__section">
                <p className="tagline-chapter">Role</p>
                <p>{study.responsibility}</p>
              </article>

              <article className="positioning-case-dialog__section">
                <p className="tagline-chapter">Approach</p>
                <p>{study.approach}</p>
              </article>

              <article className="positioning-case-dialog__section">
                <p className="tagline-chapter">Outcome</p>
                <p>{study.outcome}</p>
              </article>
            </div>

            {study.confidentialityNote ? (
              <p className="positioning-case-dialog__note">{study.confidentialityNote}</p>
            ) : null}
          </div>

          <div className="positioning-case-dialog__footer">
            <div className="positioning-case-dialog__nav">
              {studies.length > 1 ? (
                <>
                  <button
                    type="button"
                    className="positioning-case-dialog__nav-button"
                    onClick={() => onNavigate(-1)}
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    className="positioning-case-dialog__nav-button"
                    onClick={() => onNavigate(1)}
                  >
                    Next
                  </button>
                </>
              ) : null}
            </div>

            {study.externalLink ? (
              <a
                href={study.externalLink}
                target="_blank"
                rel="noreferrer"
                className="positioning-link"
              >
                Visit related site
                <i className="ph ph-arrow-up-right" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
