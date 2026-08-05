import React from "react";
import { BsArrowRight } from "react-icons/bs";
import { experimental_useFormStatus as useFormStatus } from "react-dom";

export default function SubmitBtn() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-ink px-6 py-3 text-body text-paper transition-colors duration-1 hover:bg-accent hover:text-accent-contrast disabled:opacity-60 sm:w-fit"
    >
      {pending ? (
        "Sending…"
      ) : (
        <>
          Send message
          <BsArrowRight
            className="transition-transform duration-1 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </>
      )}
    </button>
  );
}
