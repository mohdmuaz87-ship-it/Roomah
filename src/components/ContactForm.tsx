"use client";

import { useState, type FormEvent } from "react";
import { contactForm } from "../../content";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  const fieldClass =
    "mt-2 min-h-11 w-full border border-stone-2 bg-stone px-3 text-body text-ink";
  const labelClass = "block text-small text-ink";

  return (
    <form className="mt-10 max-w-xl space-y-6" onSubmit={onSubmit} noValidate>
      <p className="text-small text-ink-soft">{contactForm.note}</p>

      <label className={labelClass}>
        Name
        <input className={fieldClass} name="name" type="text" autoComplete="name" required />
      </label>

      <label className={labelClass}>
        Phone
        <input className={fieldClass} name="phone" type="tel" autoComplete="tel" required />
      </label>

      <label className={labelClass}>
        Property type
        <select className={fieldClass} name="propertyType" required defaultValue="">
          <option value="" disabled>
            Select
          </option>
          {contactForm.propertyTypes.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>

      <label className={labelClass}>
        Location
        <input className={fieldClass} name="location" type="text" required />
      </label>

      <label className={labelClass}>
        Service needed
        <select className={fieldClass} name="service" required defaultValue="">
          <option value="" disabled>
            Select
          </option>
          {contactForm.services.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>

      <label className={labelClass}>
        Budget range
        <select className={fieldClass} name="budget" required defaultValue="">
          <option value="" disabled>
            Select
          </option>
          {contactForm.budgetRanges.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>

      <label className={labelClass}>
        Key collection date
        <input className={fieldClass} name="keyCollectionDate" type="date" required />
      </label>

      <button
        type="submit"
        className="inline-flex min-h-11 items-center justify-center border border-ink bg-ink px-5 text-small text-stone transition-colors duration-300 ease-[var(--ease)] hover:bg-transparent hover:text-ink"
      >
        {contactForm.submitLabel}
      </button>

      {sent ? (
        <p className="text-small text-brass" role="status">
          [CONFIRMATION] Enquiry captured in the browser only — connect a backend before publish.
        </p>
      ) : null}
    </form>
  );
}
