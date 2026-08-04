import SectionShell from "@/components/home/SectionShell";
import { aboutParagraphs, siteMeta } from "@/data/homepage";

export default function About() {
  return (
    <SectionShell
      id="about"
      label="About me"
      title="A career without boundaries."
      className=""
      headerClassName=""
    >
      {/*<div className="content__block grid-block">*/}
      {/*  <div className="container-fluid p-0">*/}
      {/*    <div className="row g-0">*/}
      {/*      <div className="col-12 grid-item">*/}
      {/*        <div*/}
      {/*          className="divider divider-image about-image-1 top-center animate-in-up"*/}
      {/*          aria-label="Abstract landscape from Tim De Smet's about section"*/}
      {/*          role="img"*/}
      {/*        />*/}
      {/*      </div>*/}
      {/*    </div>*/}
      {/*  </div>*/}
      {/*</div>*/}
      <div className="content__block grid-block">
        <div className="container-fluid p-0">
          <div className="row g-0 justify-content-between">
            <div className="col-12 col-md-8 col-lg-7 col-xxl-9 grid-item about-descr pre-grid">
              <div className="positioning-about__body">
                {aboutParagraphs.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className="about-descr__text type-basic-160lh animate-in-up"
                    data-delay={index * 90}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <div className="col-12 col-md-4 col-xxl-3 grid-item about-info pre-grid">
              <div className="about-info__item animate-in-up">
                <h6>Tim De Smet</h6>
              </div>
              <div className="about-info__item animate-in-up">
                <h6>
                  <a
                    className="link-inline text-link"
                    href={`tel:${siteMeta.phone.replace(/\s+/g, "")}`}
                  >
                    {siteMeta.phone}
                  </a>
                </h6>
              </div>
              <div className="about-info__item animate-in-up">
                <h6>
                  <a className="link-inline text-link" href={`mailto:${siteMeta.email}`}>
                    {siteMeta.email}
                  </a>
                </h6>
              </div>
              <div className="about-info__item animate-in-up">
                <h6>
                  <a
                    className="link-inline text-link"
                    href="https://maps.app.goo.gl/SqhLerAUfwwzhiV28"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {siteMeta.location}
                  </a>
                </h6>
              </div>
              <div className="about-info__item animate-in-up">
                <p className="positioning-about__note">
                  Available for selected freelance and fractional assignments with meaningful ownership.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
