import TypedText from "@/components/animation/TypedText";

export default function Hero() {
  return (
      <section id="home" className="main home">
        <div className="main__intro">
          <div className="container-fluid p-0 fullheight-desktop">
            <div className="row g-0 fullheight-desktop align-items-xl-stretch">
              <div className="col-12 col-xl-2" />
              <div className="col-12 col-xl-8 fullheight-desktop">
                <div id="headline" className="headline d-flex align-items-start flex-column loading-wrap">
                  <p className="headline__subtitle space-bottom loading__item hero-animate-in-up" data-duration="0.7" data-delay="100">
                    Hello!
                    <br />I am <TypedText loop={false}><b>Tim De Smet</b></TypedText>
                  </p>
                  <h1 className="headline__title loading__item hero-animate-in-up" data-duration="0.7" data-delay="300">
                    Turning ideas<br /> into reality.
                  </h1>
                  <div className="headline__btn loading__item hero-animate-in-up" data-duration="0.7" data-delay="600">
                    <a className="btn btn-line-small icon-right slide-right-down" href="#work">
                      <span className="btn-caption">Scroll for more</span>
                      <i className="ph ph-arrow-down-right" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-12 col-xl-2" />
            </div>
          </div>
        </div>
    </section>
  );
}
