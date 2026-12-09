"use client";

import type { CaseStudy } from "@/data/homepage";
import CaseMediaSlider from "@/components/home/CaseMediaSlider";
import React from "react";
import { createPortal } from "react-dom";

type CaseStudyDialogProps = {
  studies: CaseStudy[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
};

// Must match the closing animation duration in styles.css (.positioning-case-dialog.is-closing).
const CLOSE_ANIMATION_MS = 280;

export default function CaseStudyDialog({
  studies,
  activeIndex,
  onClose,
  onNavigate,
}: CaseStudyDialogProps) {
  const [mounted, setMounted] = React.useState(false);
  // Index that is actually rendered: lags behind activeIndex on close so the exit animation can play.
  const [renderedIndex, setRenderedIndex] = React.useState<number | null>(activeIndex);
  const [isClosing, setIsClosing] = React.useState(false);
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);
  const returnFocusRef = React.useRef<HTMLElement | null>(null);

  const study = renderedIndex === null ? null : studies[renderedIndex];
  const isRendered = study !== null;

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (activeIndex !== null) {
      setRenderedIndex(activeIndex);
      setIsClosing(false);
      return;
    }

    setIsClosing(true);
    const timer = window.setTimeout(() => {
      setRenderedIndex(null);
      setIsClosing(false);
    }, CLOSE_ANIMATION_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex]);

  React.useEffect(() => {
    if (!isRendered) return;

    const body = document.body;
    const previousOverflow = body.style.overflow;

    returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    body.style.overflow = "hidden";
    body.classList.add("positioning-case-dialog-open");
    closeButtonRef.current?.focus({ preventScroll: true });

    return () => {
      body.style.overflow = previousOverflow;
      body.classList.remove("positioning-case-dialog-open");
      returnFocusRef.current?.focus({ preventScroll: true });
    };
  }, [isRendered]);

  React.useEffect(() => {
    if (!isRendered || isClosing) return;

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

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isRendered, isClosing, studies.length, onClose, onNavigate]);

  if (!mounted || !study || renderedIndex === null) {
    return null;
  }

  return createPortal(
    <div
      className={`positioning-case-dialog${isClosing ? " is-closing" : ""}`}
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
                {String(renderedIndex + 1).padStart(2, "0")} / {String(studies.length).padStart(2, "0")}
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

                {study.images && study.images.length > 0 ? (
                  <CaseMediaSlider
                    key={study.title}
                    images={study.images}
                    variant="dialog"
                    sizes="(max-width: 1199px) 100vw, 60vw"
                  />
                ) : null}
              </div>

              <div className="positioning-case-dialog__hero-side">
                {study.technologies && study.technologies.length > 0 ? (
                  <div className="positioning-case-dialog__tech">
                    <p className="tagline-chapter">Technologies</p>
                    <ul className="positioning-tech-list positioning-tech-list--dialog">
                      {study.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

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
