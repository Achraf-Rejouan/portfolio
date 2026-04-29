"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";
import { sendEmail } from "@/actions/sendEmail";
import SubmitBtn from "./submit-btn";
import toast from "react-hot-toast";

export default function Contact() {
  const { ref } = useSectionInView("Contact");
  const fieldClassName =
    "rounded-xl border-[1.5px] border-gray-300 bg-white px-4 text-gray-900 outline-none transition-all placeholder:text-gray-500 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/20 dark:border-white/25 dark:bg-white/10 dark:text-white dark:placeholder:text-gray-400 dark:focus:border-white dark:focus:ring-white/20";

  return (
    <motion.section
      id="contact"
      ref={ref}
      className="mb-20 sm:mb-28 w-[min(100%,38rem)] text-center"
      initial={{
        opacity: 0,
      }}
      whileInView={{
        opacity: 1,
      }}
      transition={{
        duration: 1,
      }}
      viewport={{
        once: true,
      }}
    >
      <SectionHeading>Contact me</SectionHeading>

      <p className="text-gray-700 -mt-6 dark:text-white/80">
        Please contact me directly at{" "}
        <a className="underline" href="mailto:achrafrejouan@gmail.com">
          achrafrejouan@gmail.com
        </a>{" "}
        or through this form.
      </p>

      <form
        className="mt-10 flex flex-col dark:text-black"
        action={async (formData) => {
          const { error } = await sendEmail(formData);

          if (error) {
            toast.error(error);
            return;
          }

          toast.success("Email sent successfully!");
        }}
      >
        <input
          className={`h-14 ${fieldClassName}`}
          name="senderEmail"
          type="email"
          required
          maxLength={500}
          placeholder="Your email address"
        />
        <textarea
          className={`my-3 h-52 p-4 ${fieldClassName}`}
          name="message"
          placeholder="Write your message here"
          required
          maxLength={5000}
        />
        <SubmitBtn />
      </form>
    </motion.section>
  );
}
