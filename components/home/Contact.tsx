"use client";

import HoverCursorEffect from "@/components/animation/HoverCursorEffect";
import VelocityMarquee from "@/components/animation/VelocityMarquee";
import SectionShell from "@/components/home/SectionShell";
import { footerMarqueeItems, siteMeta } from "@/data/homepage";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSubmit } from "@formspree/react";
import Script from "next/script";
import React from "react";
import { useForm as useHookForm } from "react-hook-form";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ContactForm, contactSchema } from "@/lib/schemas/contact";

declare global {
  interface Window {
    grecaptcha?: {
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
      ready: (callback: () => void) => void;
    };
  }
}

function ContactMarquee() {
  return (
    <div className="footer footer-marquee">
      <div className="container-fluid p-0">
        <div className="row g-0">
          <div className="col-12">
            <div className="content__block no-padding">
              <VelocityMarquee className="items items--gsap">
                {footerMarqueeItems.map((item, index) => (
                  <div key={index} className="item item-regular text">
                    <a className="item__text" href="#contact" target="_self" rel="noreferrer">
                      {item}
                    </a>
                    <div className="item__image">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 92.3 93.1" fill="currentColor">
                        <g>
                          <rect x="45.7" className="st0" width={1} height="93.1" />
                          <rect
                            x="45.7"
                            y={0}
                            transform="matrix(0.8412 -0.5407 0.5407 0.8412 -17.8476 32.3497)"
                            className="st0"
                            width={1}
                            height="93.1"
                          />
                          <rect
                            x="45.7"
                            y={0}
                            transform="matrix(0.4155 -0.9096 0.9096 0.4155 -15.3764 69.2119)"
                            className="st0"
                            width={1}
                            height="93.1"
                          />
                          <rect
                            x="-0.4"
                            y="46.1"
                            transform="matrix(0.9898 -0.1425 0.1425 0.9898 -6.1646 7.0506)"
                            className="st0"
                            width="93.1"
                            height={1}
                          />
                          <rect
                            x="-0.4"
                            y="46.1"
                            transform="matrix(0.7556 -0.655 0.655 0.7556 -19.2157 41.618)"
                            className="st0"
                            width="93.1"
                            height={1}
                          />
                          <rect
                            x="-0.4"
                            y="46.1"
                            transform="matrix(0.2812 -0.9597 0.9597 0.2812 -11.5032 77.7858)"
                            className="st0"
                            width="93.1"
                            height={1}
                          />
                          <rect
                            x="45.7"
                            y={0}
                            transform="matrix(0.9595 -0.2817 0.2817 0.9595 -11.2479 14.8866)"
                            className="st0"
                            width={1}
                            height="93.1"
                          />
                          <rect
                            x="45.7"
                            y={0}
                            transform="matrix(0.6549 -0.7557 0.7557 0.6549 -19.2631 50.9572)"
                            className="st0"
                            width={1}
                            height="93.1"
                          />
                          <rect
                            x="45.7"
                            y={0}
                            transform="matrix(0.1423 -0.9898 0.9898 0.1423 -6.4999 85.629)"
                            className="st0"
                            width={1}
                            height="93.1"
                          />
                          <rect
                            x="-0.4"
                            y="46.1"
                            transform="matrix(0.9097 -0.4153 0.4153 0.9097 -15.1716 23.381)"
                            className="st0"
                            width="93.1"
                            height={1}
                          />
                          <rect
                            x="-0.4"
                            y="46.1"
                            transform="matrix(0.5411 -0.8409 0.8409 0.5411 -17.9774 60.1901)"
                            className="st0"
                            width="93.1"
                            height={1}
                          />
                        </g>
                      </svg>
                    </div>
                  </div>
                ))}
              </VelocityMarquee>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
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
      formData.set("Name", data.name);
      formData.set("Company", data.company || "");
      formData.set("Email", data.email);
      formData.set("Challenge", data.challenge);
      formData.set("Desired timing", data.timing || "");
      formData.set("Engagement type or budget", data.engagement || "");
      formData.set("_subject", "New challenge discussion request");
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
      toast.success("Message sent. I will get back to you soon.");
    } catch {
      toast.error("Submission failed. Please try again later.");
    } finally {
      setFormspreeSubmitting(false);
    }
  };

  return (
    <>
      {recaptchaSiteKey ? (
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${recaptchaSiteKey}`}
          strategy="afterInteractive"
          onLoad={() => setRecaptchaReady(true)}
        />
      ) : null}
      <SectionShell
        id="contact"
        label="Contact"
        title="Let's connect."
        intro="Tell me what you are trying to build, improve or solve. I am available for selected freelance and fractional assignments involving technical leadership, digital products, platforms, infrastructure and business automation."
        className="contact no-padding-bottom positioning-contact"
        headerClassName="section-form-title"
        footer={<ContactMarquee />}
      >
        <div className="content__block grid-block pre-grid-items">
          <div className="form-container positioning-contact__form">
            <form className="form contact-form" id="contact-form" onSubmit={handleSubmit(onSubmit)}>
              <input type="hidden" name="_subject" value="New challenge discussion request" />
              <label htmlFor="contact-company-website" className="sr-only" style={{ display: "none" }}>
                Leave this field empty
              </label>
              <input
                id="contact-company-website"
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                style={{ display: "none" }}
                aria-hidden="true"
                ref={honeypotRef}
              />
              <div className="container-fluid p-0">
                <div className="row gx-0">
                  <div className="col-12 col-md-6 form__item animate-in-up">
                    <label htmlFor="contact-name">Name</label>
                    <input {...register("name")} id="contact-name" type="text" placeholder="Your name*" />
                    {errors.name && <p className="form-error">{String(errors.name.message)}</p>}
                  </div>
                  <div className="col-12 col-md-6 form__item animate-in-up">
                    <label htmlFor="contact-company">Company</label>
                    <input {...register("company")} id="contact-company" type="text" placeholder="Company name" />
                    {errors.company && <p className="form-error">{String(errors.company.message)}</p>}
                  </div>
                  <div className="col-12 col-md-6 form__item animate-in-up">
                    <label htmlFor="contact-email">Email</label>
                    <input {...register("email")} id="contact-email" type="email" placeholder="Email*" />
                    {errors.email && <p className="form-error">{String(errors.email.message)}</p>}
                  </div>
                  <div className="col-12 col-md-6 form__item animate-in-up">
                    <label htmlFor="contact-timing">Desired timing</label>
                    <input
                      {...register("timing")}
                      id="contact-timing"
                      type="text"
                      placeholder="For example: this quarter"
                    />
                    {errors.timing && <p className="form-error">{String(errors.timing.message)}</p>}
                  </div>
                  <div className="col-12 form__item animate-in-up">
                    <label htmlFor="contact-challenge">What are you trying to solve?</label>
                    <textarea
                      {...register("challenge")}
                      id="contact-challenge"
                      placeholder="A few words about the challenge, the context and what needs to move forward*"
                      defaultValue=""
                    />
                    {errors.challenge && <p className="form-error">{String(errors.challenge.message)}</p>}
                  </div>
                  <div className="col-12 form__item animate-in-up">
                    <label htmlFor="contact-engagement">Engagement type or budget</label>
                    <input
                      {...register("engagement")}
                      id="contact-engagement"
                      type="text"
                      placeholder="Optional: fractional leadership, project lead, architecture support, budget range..."
                    />
                    {errors.engagement && <p className="form-error">{String(errors.engagement.message)}</p>}
                  </div>
                  <div className="col-12 form__item animate-in-up">
                    <HoverCursorEffect
                      as="button"
                      className="btn btn-default hover-default"
                      type="submit"
                      disabled={isSubmitting || formspreeSubmitting}
                    >
                      <span className="btn-caption">Discuss the challenge</span>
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
                  <a
                    className="link-small-160lh animate-in-up"
                    href="https://maps.app.goo.gl/SqhLerAUfwwzhiV28"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {siteMeta.location}
                  </a>
                </p>
              </div>
              <div className="col-12 col-md-6 col-lg-3 contact-data__item grid-item">
                <p className="contact-data__title tagline-chapter animate-in-up">Email</p>
                <p className="contact-data__text small type-basic-160lh">
                  <a className="link-small-160lh animate-in-up" href={`mailto:${siteMeta.email}`}>
                    {siteMeta.email}
                  </a>
                </p>
              </div>
              <div className="col-12 col-md-6 col-lg-3 contact-data__item grid-item">
                <p className="contact-data__title tagline-chapter animate-in-up">Phone</p>
                <p className="contact-data__text small type-basic-160lh">
                  <a
                    className="link-small-160lh animate-in-up"
                    href={`tel:${siteMeta.phone.replace(/\s+/g, "")}`}
                  >
                    {siteMeta.phone}
                  </a>
                </p>
              </div>
              <div className="col-12 col-md-6 col-lg-3 contact-data__item grid-item">
                <p className="contact-data__title tagline-chapter animate-in-up">Connect</p>
                <p className="contact-data__text small type-basic-160lh">
                  <a
                      className="link-small-160lh animate-in-up"
                      href={`https://www.linkedin.com/in/t-desmet/`}
                      target="_blank"
                      rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
