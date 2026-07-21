"use client";

import React from "react";
import SectionHeading from "./section-heading";
import Reveal from "./reveal";
import { useSectionInView } from "@/lib/observe";
import { sendEmail } from "@/actions/sendEmail";
import SubmitBtn from "./submit-btn";
import toast from "react-hot-toast";

export default function Contact() {
  const { ref } = useSectionInView("Contact");

  // Hairline field on the sunk surface. Border is the control-boundary token
  // (>=3:1); the accent focus ring comes from the global :focus-visible rule,
  // and the border also shifts to accent on focus for a clear form affordance.
  const fieldClassName =
    "w-full rounded-sm border border-rule-strong bg-paper-sunk px-4 py-3 text-body text-ink placeholder:text-ink-faint transition-colors duration-1 focus:border-accent";

  return (
    <section
      id="contact"
      ref={ref}
      className="w-full scroll-mt-28 mb-20 sm:mb-28"
    >
      <div className="wrap">
        <SectionHeading
          eyebrow="05 / Contact"
          intro={
            <>
              Reach me directly at{" "}
              <a
                className="link-underline text-ink"
                href="mailto:achrafrejouan@gmail.com"
              >
                achrafrejouan@gmail.com
              </a>
              , or use the form below.
            </>
          }
        >
          Get in touch
        </SectionHeading>

        <div className="grid-12">
          <Reveal className="col-span-12 md:col-span-9 md:col-start-4 lg:col-span-8">
            <form
              className="flex flex-col gap-6"
              action={async (formData) => {
                const { error } = await sendEmail(formData);

                if (error) {
                  toast.error(error);
                  return;
                }

                toast.success("Message sent.");
              }}
            >
              <div className="flex flex-col gap-2">
                <label htmlFor="senderEmail" className="eyebrow">
                  Email
                </label>
                <input
                  id="senderEmail"
                  className={`h-12 ${fieldClassName}`}
                  name="senderEmail"
                  type="email"
                  required
                  maxLength={500}
                  placeholder="you@example.com"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="eyebrow">
                  Message
                </label>
                <textarea
                  id="message"
                  className={`min-h-[10rem] resize-y ${fieldClassName}`}
                  name="message"
                  required
                  maxLength={5000}
                  rows={7}
                  placeholder="What are you building?"
                />
              </div>

              <SubmitBtn />
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
