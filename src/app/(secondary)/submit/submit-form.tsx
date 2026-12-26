"use client";

import { useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import styles from "./submit.module.css";

import { sendDemo } from "./send-demo";
import { MAX_MESSAGE_LENGTH, STYLES, validateField, type DemoFields } from "./validation";

type FormErrors = Partial<Record<keyof DemoFields, string>>;

const INITIAL_FORM: DemoFields = {
  artistName: "",
  email: "",
  trackUrl: "",
  style: "",
  message: "",
};

export function SubmitForm() {
  const formId = useId();
  const [values, setValues] = useState<DemoFields>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<keyof DemoFields, boolean>>({
    artistName: false,
    email: false,
    trackUrl: false,
    style: false,
    message: false,
  });

  const requestId = useRef<string | null>(null);
  const sending = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const issues: FormErrors = {};
    for (const field of Object.keys(INITIAL_FORM) as (keyof DemoFields)[]) {
      const error = validateField(field, values[field]);
      if (error) issues[field] = error;
    }
    setErrors(issues);
    setTouched({ artistName: true, email: true, trackUrl: true, style: true, message: true });
    const firstInvalid = Object.keys(issues)[0];
    if (firstInvalid) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    sending.current = true;
    setStatus("sending");
    try {
      requestId.current ??= crypto.randomUUID();
      if (!await sendDemo(values, requestId.current)) {
        setStatus("error");
        return;
      }
      setValues(INITIAL_FORM);
      setTouched({ artistName: false, email: false, trackUrl: false, style: false, message: false });
      requestId.current = null;
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    const fieldName = name as keyof DemoFields;
    setStatus("idle");
    requestId.current = null;
    setValues((prev) => ({ ...prev, [fieldName]: value }));

    if (touched[fieldName]) {
      const error = validateField(fieldName, value);
      setErrors((prev) => ({ ...prev, [fieldName]: error }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    const fieldName = name as keyof DemoFields;
    setTouched((prev) => ({ ...prev, [fieldName]: true }));
    const error = validateField(fieldName, value);
    setErrors((prev) => ({ ...prev, [fieldName]: error }));
  };

  const artistNameId = `${formId}-artistName`;
  const emailId = `${formId}-email`;
  const trackUrlId = `${formId}-trackUrl`;
  const styleId = `${formId}-style`;
  const messageId = `${formId}-message`;

  return (
    <section className={styles.formCard} aria-labelledby={`${formId}-heading`}>
      <header className={styles.formHeader}>
        <h2 id={`${formId}-heading`}>Demo form</h2>
        <p id={`${formId}-status-note`}>
          Send a private track link here or{" "}
          <a href="#demo-contact">use the email address on this page</a>.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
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
              readOnly={status === "sending"}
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
              readOnly={status === "sending"}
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
              readOnly={status === "sending"}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-required="true"
              aria-invalid={!!errors.trackUrl}
              aria-describedby={`${trackUrlId}-helper ${errors.trackUrl ? `${trackUrlId}-error` : ""}`.trim()}
            />
            <span id={`${trackUrlId}-helper`} className={styles.fieldHelper}>
              SoundCloud, Dropbox or Google Drive links only.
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
            <label htmlFor={styleId} className={styles.fieldLabel}>
              <span>
                Style <span className={styles.requiredMark}>*</span>
              </span>
            </label>
            <select
              id={styleId}
              name="style"
              required
              value={values.style}
              disabled={status === "sending"}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-required="true"
              aria-invalid={!!errors.style}
              aria-describedby={errors.style ? `${styleId}-error` : undefined}
            >
              <option value="" disabled>
                Choose a style
              </option>
              {STYLES.map((style) => (
                <option key={style}>{style}</option>
              ))}
            </select>
            {errors.style && (
              <span
                id={`${styleId}-error`}
                className={styles.fieldError}
                role="alert"
              >
                {errors.style}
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
              readOnly={status === "sending"}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={!!errors.message}
              aria-describedby={`${messageId}-helper ${messageId}-count ${errors.message ? `${messageId}-error` : ""}`.trim()}
            />
            <div className={styles.charCounter} id={`${messageId}-count`}>
              {values.message.length} / {MAX_MESSAGE_LENGTH} characters
            </div>
            <span id={`${messageId}-helper`} className={styles.fieldHelper}>
              Brief notes about the track or collaborators.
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

        <div className={styles.submitBlock} data-status={status}>
          <button type="submit" disabled={status === "sending"} className={styles.submitButton}>
            {status === "sending" ? "Sending…" : "Send demo"}
            {status === "sending" && (
              <span className={styles.levels} aria-hidden="true">
                <span /><span /><span /><span />
              </span>
            )}
          </button>
          <div role="status" aria-live="polite">
            {status === "sent" && "Your demo has been sent to Sounds of Morocco."}
            {status === "error" && (
              <>We couldn’t confirm your submission. Try again or <a className={styles.emailLink} href="#demo-contact">send your demo by email</a>.</>
            )}
          </div>
        </div>
      </form>
    </section>
  );
}
