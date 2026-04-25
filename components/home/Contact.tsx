"use client";

import HoverCursorEffect from "@/components/animation/HoverCursorEffect";
import RevealText from "@/components/animation/RevealText";
import VelocityMarquee from "@/components/animation/VelocityMarquee";
import { useForm as useHookForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, ContactForm } from "@/lib/schemas/contact";
import React from "react";
import { useSubmit } from "@formspree/react";
import { toast, ToastContainer } from "react-toastify";
import Script from "next/script";
import "react-toastify/dist/ReactToastify.css";

declare global {
  interface Window {
    grecaptcha?: {
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
      ready: (callback: () => void) => void;
    };
  }
}

export default function Contact() {
  const formId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID || "meoljlry";
  const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";
  const [recaptchaReady, setRecaptchaReady] = React.useState(false);
  const [formspreeSubmitting, setFormspreeSubmitting] = React.useState(false);
  const honeypotRef = React.useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useHookForm<ContactForm>({ resolver: zodResolver(contactSchema) });

  const getRecaptchaToken = React.useCallback(async () => {
    if (!recaptchaSiteKey) return undefined;
    if (!window.grecaptcha?.ready || !window.grecaptcha.execute) return undefined;

    return new Promise<string>((resolve, reject) => {
      window.grecaptcha?.ready(() => {
        window.grecaptcha
          ?.execute(recaptchaSiteKey, { action: "submit" })
          .then(resolve)
          .catch(reject);
      });
    });
  }, [recaptchaSiteKey]);

  const submitToFormspree = useSubmit<ContactForm>(formId);

  // helper to safely index validation errors for keys like "E-mail"
  type ErrorsMap = { [k: string]: { message?: string } | undefined };
  const errs = errors as unknown as ErrorsMap;

  const onSubmit = async (data: ContactForm) => {
    if (!recaptchaSiteKey) {
      toast.error("Spam protection is not configured yet.");
      return;
    }

    if (!recaptchaReady || !window.grecaptcha) {
      toast.error("Spam protection is still loading. Please retry in a moment.");
      return;
    }

    try {
      const formData = new FormData();
      formData.set("Name", data.Name);
      formData.set("Company", data.Company || "");
      formData.set("E-mail", data["E-mail"]);
      formData.set("Phone", data.Phone || "");
      formData.set("Message", data.Message);
      formData.set("_subject", "New portfolio contact request");
      formData.set("_gotcha", honeypotRef.current?.value || "");

      const recaptchaToken = await getRecaptchaToken();
      if (!recaptchaToken) {
        toast.error("Could not verify reCAPTCHA. Please try again.");
        return;
      }
      formData.set("g-recaptcha-response", recaptchaToken);

      setFormspreeSubmitting(true);
      const submission = await submitToFormspree(formData);
      if (submission.kind === "error") {
        toast.error("Submission failed. Please retry in a moment.");
        return;
      }

      reset();
      toast.success("Message sent — thanks!");
    } catch {
      toast.error("Submission failed — please try again later.");
    } finally {
      setFormspreeSubmitting(false);
    }
  };

  return (
    <section id="contact" className="inner contact inner-grid-bottom no-padding-bottom">
      {recaptchaSiteKey ? (
        <Script src={`https://www.google.com/recaptcha/api.js?render=${recaptchaSiteKey}`} strategy="afterInteractive" onLoad={() => setRecaptchaReady(true)} />
      ) : null}
      <div className="inner__wrapper">
        <div className="container-fluid p-0">
          <div className="row g-0">
            <div className="col-12 col-xl-2">
              <div className="inner__name">
                <div className="content__block name-block">
                  <span className="section-name icon-right animate-in-up">
                    <span className="section-name-caption">Contact</span>
                    <i className="ph ph-arrow-down-right" />
                  </span>
                </div>
              </div>
            </div>
            <div className="col-12 col-xl-8">
              <div className="inner__content">
                <div className="content__block section-form-title">
                  <div className="block__descr">
                    <RevealText as="h2" className=" animate-in-up">
                      Just say hello!
                    </RevealText>
                    <p className="h2__text text-twothirds type-basic-160lh animate-in-up">Want to know more about me, tell me about your project or just to say hello? Drop me a line and I&apos;ll get back as soon as possible.</p>
                  </div>
                </div>
                <div className="content__block grid-block pre-grid-items">
                  <div className="form-container">
                    <div className="form__reply centered text-center">
                      <i className="ph-thin ph-smiley reply__icon" />
                      <p className="reply__title">Done!</p>
                      <span className="reply__text">Thanks for your message. I&apos;ll get back as soon as possible.</span>
                    </div>
                    <form className="form contact-form" id="contact-form" onSubmit={handleSubmit(onSubmit)}>
                      <input type="hidden" name="_subject" value="New portfolio contact request" />
                      <label htmlFor="contact-company-website" className="sr-only" style={{ display: "none" }}>
                        Leave this field empty
                      </label>
                      <input id="contact-company-website" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" ref={honeypotRef} />
                      <div className="container-fluid p-0">
                        <div className="row gx-0">
                          <div className="col-12 col-md-6 form__item animate-in-up">
                            <input {...register("Name")} type="text" name="Name" placeholder="Your name*" />
                            {errors.Name && <p className="form-error">{String(errors.Name.message)}</p>}
                          </div>
                          <div className="col-12 col-md-6 form__item animate-in-up">
                            <input {...register("Company")} type="text" name="Company" placeholder="Company name" />
                            {errors.Company && <p className="form-error">{String(errors.Company.message)}</p>}
                          </div>
                          <div className="col-12 col-md-6 form__item animate-in-up">
                            <input {...register("E-mail")} type="email" name="E-mail" placeholder="Email*" />
                            {errs["E-mail"] && <p className="form-error">{String(errs["E-mail"]?.message)}</p>}
                          </div>
                          <div className="col-12 col-md-6 form__item animate-in-up">
                            <input {...register("Phone")} type="tel" name="Phone" placeholder="Phone" />
                            {errors.Phone && <p className="form-error">{String(errors.Phone.message)}</p>}
                          </div>
                          <div className="col-12 form__item animate-in-up">
                            <textarea {...register("Message")} name="Message" placeholder="A few words about your project*" defaultValue={""} />
                            {errors.Message && <p className="form-error">{String(errors.Message.message)}</p>}
                          </div>
                          <div className="col-12 form__item animate-in-up">
                            <HoverCursorEffect as="button" className="btn btn-default hover-default" type="submit" disabled={isSubmitting || formspreeSubmitting}>
                              <span className="btn-caption">Submit request</span>
                            </HoverCursorEffect>
                          </div>
                        </div>
                      </div>
                    </form>
                    <ToastContainer position="top-right" />
                  </div>
                </div>
                <div className="content__block grid-block">
                  <div className="container-fluid p-0 contact-data">
                    <div className="row g-0">
                      <div className="col-12 col-md-6 col-lg-3 contact-data__item grid-item">
                        <p className="contact-data__title tagline-chapter animate-in-up">Location</p>
                        <p className="contact-data__text small type-basic-160lh">
                          <a className="link-small-160lh animate-in-up" href="https://maps.app.goo.gl/xMJXTEUeHkv6kYRQ6" target="_blank">
                            Antwerp, Belgium
                            <br />
                            2000
                          </a>
                        </p>
                      </div>
                      <div className="col-12 col-md-6 col-lg-3 contact-data__item grid-item">
                        <p className="contact-data__title tagline-chapter animate-in-up">Phone</p>
                        <p className="contact-data__text small type-basic-160lh">
                          <a className="link-small-160lh animate-in-up" href="tel:+3233693333">
                            +32 3 369 33 33
                          </a>
                        </p>
                      </div>
                      <div className="col-12 col-md-6 col-lg-3 contact-data__item grid-item">
                        <p className="contact-data__title tagline-chapter animate-in-up">Email</p>
                        <p className="contact-data__text small type-basic-160lh">
                          <a className="link-small-160lh animate-in-up" href="#contact">
                            hello@wizzou.com
                          </a>
                        </p>
                      </div>
                      <div className="col-12 col-md-6 col-lg-3 contact-data__item grid-item">
                        <p className="contact-data__title tagline-chapter animate-in-up">Working hours</p>
                        <p className="contact-data__text small type-basic-160lh animate-in-up">
                          Mon - Fri: 9am - 6pm
                          <br />
                          Sat - Sun: Closed
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12 col-xl-2" />
          </div>
        </div>
        <div className="footer footer-marquee">
          <div className="container-fluid p-0">
            <div className="row g-0">
              <div className="col-12">
                <div className="content__block no-padding">
                  <VelocityMarquee className="items items--gsap">
                    {/* single item */}
                    <div className="item item-regular text">
                      <a className="item__text" href="#contact">
                        Got an idea?
                      </a>
                      <div className="item__image">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 92.3 93.1" fill="currentColor">
                          <g>
                            <rect x="45.7" className="st0" width={1} height="93.1" />
                            <rect x="45.7" y={0} transform="matrix(0.8412 -0.5407 0.5407 0.8412 -17.8476 32.3497)" className="st0" width={1} height="93.1" />
                            <rect x="45.7" y={0} transform="matrix(0.4155 -0.9096 0.9096 0.4155 -15.3764 69.2119)" className="st0" width={1} height="93.1" />
                            <rect x="-0.4" y="46.1" transform="matrix(0.9898 -0.1425 0.1425 0.9898 -6.1646 7.0506)" className="st0" width="93.1" height={1} />
                            <rect x="-0.4" y="46.1" transform="matrix(0.7556 -0.655 0.655 0.7556 -19.2157 41.618)" className="st0" width="93.1" height={1} />
                            <rect x="-0.4" y="46.1" transform="matrix(0.2812 -0.9597 0.9597 0.2812 -11.5032 77.7858)" className="st0" width="93.1" height={1} />
                            <rect x="45.7" y={0} transform="matrix(0.9595 -0.2817 0.2817 0.9595 -11.2479 14.8866)" className="st0" width={1} height="93.1" />
                            <rect x="45.7" y={0} transform="matrix(0.6549 -0.7557 0.7557 0.6549 -19.2631 50.9572)" className="st0" width={1} height="93.1" />
                            <rect x="45.7" y={0} transform="matrix(0.1423 -0.9898 0.9898 0.1423 -6.4999 85.629)" className="st0" width={1} height="93.1" />
                            <rect x="-0.4" y="46.1" transform="matrix(0.9097 -0.4153 0.4153 0.9097 -15.1716 23.381)" className="st0" width="93.1" height={1} />
                            <rect x="-0.4" y="46.1" transform="matrix(0.5411 -0.8409 0.8409 0.5411 -17.9774 60.1901)" className="st0" width="93.1" height={1} />
                          </g>
                        </svg>
                      </div>
                    </div>
                    {/* single item */}
                    <div className="item item-regular text">
                      <a className="item__text" href="#contact">
                        Tell me!
                      </a>
                      <div className="item__image">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 92.3 93.1" fill="currentColor">
                          <g>
                            <rect x="45.7" className="st0" width={1} height="93.1" />
                            <rect x="45.7" y={0} transform="matrix(0.8412 -0.5407 0.5407 0.8412 -17.8476 32.3497)" className="st0" width={1} height="93.1" />
                            <rect x="45.7" y={0} transform="matrix(0.4155 -0.9096 0.9096 0.4155 -15.3764 69.2119)" className="st0" width={1} height="93.1" />
                            <rect x="-0.4" y="46.1" transform="matrix(0.9898 -0.1425 0.1425 0.9898 -6.1646 7.0506)" className="st0" width="93.1" height={1} />
                            <rect x="-0.4" y="46.1" transform="matrix(0.7556 -0.655 0.655 0.7556 -19.2157 41.618)" className="st0" width="93.1" height={1} />
                            <rect x="-0.4" y="46.1" transform="matrix(0.2812 -0.9597 0.9597 0.2812 -11.5032 77.7858)" className="st0" width="93.1" height={1} />
                            <rect x="45.7" y={0} transform="matrix(0.9595 -0.2817 0.2817 0.9595 -11.2479 14.8866)" className="st0" width={1} height="93.1" />
                            <rect x="45.7" y={0} transform="matrix(0.6549 -0.7557 0.7557 0.6549 -19.2631 50.9572)" className="st0" width={1} height="93.1" />
                            <rect x="45.7" y={0} transform="matrix(0.1423 -0.9898 0.9898 0.1423 -6.4999 85.629)" className="st0" width={1} height="93.1" />
                            <rect x="-0.4" y="46.1" transform="matrix(0.9097 -0.4153 0.4153 0.9097 -15.1716 23.381)" className="st0" width="93.1" height={1} />
                            <rect x="-0.4" y="46.1" transform="matrix(0.5411 -0.8409 0.8409 0.5411 -17.9774 60.1901)" className="st0" width="93.1" height={1} />
                          </g>
                        </svg>
                      </div>
                    </div>
                    {/* single item */}
                    <div className="item item-regular text">
                      <a className="item__text" href="#contact">
                        Got an idea?
                      </a>
                      <div className="item__image">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 92.3 93.1" fill="currentColor">
                          <g>
                            <rect x="45.7" className="st0" width={1} height="93.1" />
                            <rect x="45.7" y={0} transform="matrix(0.8412 -0.5407 0.5407 0.8412 -17.8476 32.3497)" className="st0" width={1} height="93.1" />
                            <rect x="45.7" y={0} transform="matrix(0.4155 -0.9096 0.9096 0.4155 -15.3764 69.2119)" className="st0" width={1} height="93.1" />
                            <rect x="-0.4" y="46.1" transform="matrix(0.9898 -0.1425 0.1425 0.9898 -6.1646 7.0506)" className="st0" width="93.1" height={1} />
                            <rect x="-0.4" y="46.1" transform="matrix(0.7556 -0.655 0.655 0.7556 -19.2157 41.618)" className="st0" width="93.1" height={1} />
                            <rect x="-0.4" y="46.1" transform="matrix(0.2812 -0.9597 0.9597 0.2812 -11.5032 77.7858)" className="st0" width="93.1" height={1} />
                            <rect x="45.7" y={0} transform="matrix(0.9595 -0.2817 0.2817 0.9595 -11.2479 14.8866)" className="st0" width={1} height="93.1" />
                            <rect x="45.7" y={0} transform="matrix(0.6549 -0.7557 0.7557 0.6549 -19.2631 50.9572)" className="st0" width={1} height="93.1" />
                            <rect x="45.7" y={0} transform="matrix(0.1423 -0.9898 0.9898 0.1423 -6.4999 85.629)" className="st0" width={1} height="93.1" />
                            <rect x="-0.4" y="46.1" transform="matrix(0.9097 -0.4153 0.4153 0.9097 -15.1716 23.381)" className="st0" width="93.1" height={1} />
                            <rect x="-0.4" y="46.1" transform="matrix(0.5411 -0.8409 0.8409 0.5411 -17.9774 60.1901)" className="st0" width="93.1" height={1} />
                          </g>
                        </svg>
                      </div>
                    </div>
                    {/* single item */}
                    <div className="item item-regular text">
                      <a className="item__text" href="#contact">
                        Tell me!
                      </a>
                      <div className="item__image">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 92.3 93.1" fill="currentColor">
                          <g>
                            <rect x="45.7" className="st0" width={1} height="93.1" />
                            <rect x="45.7" y={0} transform="matrix(0.8412 -0.5407 0.5407 0.8412 -17.8476 32.3497)" className="st0" width={1} height="93.1" />
                            <rect x="45.7" y={0} transform="matrix(0.4155 -0.9096 0.9096 0.4155 -15.3764 69.2119)" className="st0" width={1} height="93.1" />
                            <rect x="-0.4" y="46.1" transform="matrix(0.9898 -0.1425 0.1425 0.9898 -6.1646 7.0506)" className="st0" width="93.1" height={1} />
                            <rect x="-0.4" y="46.1" transform="matrix(0.7556 -0.655 0.655 0.7556 -19.2157 41.618)" className="st0" width="93.1" height={1} />
                            <rect x="-0.4" y="46.1" transform="matrix(0.2812 -0.9597 0.9597 0.2812 -11.5032 77.7858)" className="st0" width="93.1" height={1} />
                            <rect x="45.7" y={0} transform="matrix(0.9595 -0.2817 0.2817 0.9595 -11.2479 14.8866)" className="st0" width={1} height="93.1" />
                            <rect x="45.7" y={0} transform="matrix(0.6549 -0.7557 0.7557 0.6549 -19.2631 50.9572)" className="st0" width={1} height="93.1" />
                            <rect x="45.7" y={0} transform="matrix(0.1423 -0.9898 0.9898 0.1423 -6.4999 85.629)" className="st0" width={1} height="93.1" />
                            <rect x="-0.4" y="46.1" transform="matrix(0.9097 -0.4153 0.4153 0.9097 -15.1716 23.381)" className="st0" width="93.1" height={1} />
                            <rect x="-0.4" y="46.1" transform="matrix(0.5411 -0.8409 0.8409 0.5411 -17.9774 60.1901)" className="st0" width="93.1" height={1} />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </VelocityMarquee>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
