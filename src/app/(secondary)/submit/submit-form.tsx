"use client";

import { useId, useState, type ChangeEvent } from "react";
import styles from "./submit.module.css";

const MAX_MESSAGE_LENGTH = 500;

interface FormData {
  artistName: string;
  email: string;
  trackUrl: string;
  message: string;
}

interface FormErrors {
  artistName?: string;
  email?: string;
  trackUrl?: string;
  message?: string;
}

const INITIAL_FORM: FormData = {
  artistName: "",
  email: "",
  trackUrl: "",
  message: "",
};

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function SubmitForm() {
  const formId = useId();
  const [values, setValues] = useState<FormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<keyof FormData, boolean>>({
    artistName: false,
    email: false,
    trackUrl: false,
    message: false,
  });

  const validateField = (
    name: keyof FormData,
    value: string,
  ): string | undefined => {
    switch (name) {
      case "artistName":
        if (!value.trim()) return "Artist or project name is required.";
        if (value.trim().length < 2)
          return "Please enter at least 2 characters.";
        return undefined;
      case "email":
        if (!value.trim()) return "Contact email is required.";
        if (!isValidEmail(value)) return "Please enter a valid email address.";
        return undefined;
      case "trackUrl":
        if (!value.trim()) return "Track or demo link is required.";
        if (!isValidUrl(value))
          return "Please provide a valid web link (https://...).";
        return undefined;
      case "message":
        if (value.length > MAX_MESSAGE_LENGTH) {
          return `Message must be ${MAX_MESSAGE_LENGTH} characters or less.`;
        }
        return undefined;
      default:
        return undefined;
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    const fieldName = name as keyof FormData;
    setValues((prev) => ({ ...prev, [fieldName]: value }));

    if (touched[fieldName]) {
      const error = validateField(fieldName, value);
      setErrors((prev) => ({ ...prev, [fieldName]: error }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    const fieldName = name as keyof FormData;
    setTouched((prev) => ({ ...prev, [fieldName]: true }));
    const error = validateField(fieldName, value);
    setErrors((prev) => ({ ...prev, [fieldName]: error }));
  };

  const artistNameId = `${formId}-artistName`;
  const emailId = `${formId}-email`;
  const trackUrlId = `${formId}-trackUrl`;
  const messageId = `${formId}-message`;

  return (
    <section className={styles.formCard} aria-labelledby={`${formId}-heading`}>
      <header className={styles.formHeader}>
        <h2 id={`${formId}-heading`}>Demo form</h2>
        <p id={`${formId}-status-note`}>
          The form is offline. To send a demo,{" "}
          <a href="#demo-contact">use the email address on this page</a>.
        </p>
      </header>

      <form
        onSubmit={(event) => event.preventDefault()}
        noValidate
        aria-describedby={`${formId}-status-note`}
      >
        <div className={styles.fields}>
          <div className={styles.field}>
            <label htmlFor={artistNameId} className={styles.fieldLabel}>
              <span>
                Artist or Project Name{" "}
                <span className={styles.requiredMark}>*</span>
              </span>
            </label>
            <input
              id={artistNameId}
              name="artistName"
              type="text"
              required
              minLength={2}
              value={values.artistName}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-required="true"
              aria-invalid={!!errors.artistName}
              aria-describedby={`${artistNameId}-helper ${errors.artistName ? `${artistNameId}-error` : ""}`.trim()}
            />
            <span id={`${artistNameId}-helper`} className={styles.fieldHelper}>
              The primary name under which the music will be credited.
            </span>
            {errors.artistName && (
              <span
                id={`${artistNameId}-error`}
                className={styles.fieldError}
                role="alert"
              >
                {errors.artistName}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor={emailId} className={styles.fieldLabel}>
              <span>
                Contact Email <span className={styles.requiredMark}>*</span>
              </span>
            </label>
            <input
              id={emailId}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="artist@example.com"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-required="true"
              aria-invalid={!!errors.email}
              aria-describedby={`${emailId}-helper ${errors.email ? `${emailId}-error` : ""}`.trim()}
            />
            <span id={`${emailId}-helper`} className={styles.fieldHelper}>
              An address where SOM can reach you.
            </span>
            {errors.email && (
              <span
                id={`${emailId}-error`}
                className={styles.fieldError}
                role="alert"
              >
                {errors.email}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor={trackUrlId} className={styles.fieldLabel}>
              <span>
                Track or Demo Link{" "}
                <span className={styles.requiredMark}>*</span>
              </span>
            </label>
            <input
              id={trackUrlId}
              name="trackUrl"
              type="url"
              required
              autoComplete="url"
              placeholder="https://soundcloud.com/you/track-private-link"
              value={values.trackUrl}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-required="true"
              aria-invalid={!!errors.trackUrl}
              aria-describedby={`${trackUrlId}-helper ${errors.trackUrl ? `${trackUrlId}-error` : ""}`.trim()}
            />
            <span id={`${trackUrlId}-helper`} className={styles.fieldHelper}>
              Enter a private streaming or download link beginning with http://
              or https://.
            </span>
            {errors.trackUrl && (
              <span
                id={`${trackUrlId}-error`}
                className={styles.fieldError}
                role="alert"
              >
                {errors.trackUrl}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor={messageId} className={styles.fieldLabel}>
              <span>Message &amp; Notes</span>
              <span className={styles.optionalMark}>Optional</span>
            </label>
            <textarea
              id={messageId}
              name="message"
              rows={4}
              maxLength={MAX_MESSAGE_LENGTH}
              placeholder="Share context on your sound identity, production background, or track vision..."
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={!!errors.message}
              aria-describedby={`${messageId}-helper ${messageId}-count ${errors.message ? `${messageId}-error` : ""}`.trim()}
            />
            <div className={styles.charCounter} id={`${messageId}-count`}>
              {values.message.length} / {MAX_MESSAGE_LENGTH} characters
            </div>
            <span id={`${messageId}-helper`} className={styles.fieldHelper}>
              Brief notes about the track, collaborators, or genre direction.
            </span>
            {errors.message && (
              <span
                id={`${messageId}-error`}
                className={styles.fieldError}
                role="alert"
              >
                {errors.message}
              </span>
            )}
          </div>
        </div>

        <div className={styles.submitBlock}>
          <button type="submit" disabled className={styles.submitButton}>
            Online submission unavailable
          </button>
        </div>
      </form>
    </section>
  );
}
