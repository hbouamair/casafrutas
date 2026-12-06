"use client";

import { useState } from "react";

export function ContactForm({ classic = false }: { classic?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Please try again.");
      }
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <p role="status">
        Thank you. Your message is with us — we reply within 24 hours.
      </p>
    );
  }

  return (
    <form className={classic ? "contact-form" : undefined} onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="name">Name:</label>
        <input
          id="name"
          name="name"
          required
          autoComplete="name"
          placeholder={classic ? "Enter Name" : undefined}
        />
      </div>
      <div className="field">
        <label htmlFor="email">Email:</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={classic ? "Enter Email" : undefined}
        />
      </div>
      <div className="field">
        <label htmlFor="message">Message:</label>
        <textarea
          id="message"
          name="message"
          required
          placeholder={classic ? "Enter Your Message" : undefined}
        />
      </div>
      {status === "error" ? (
        <p role="alert" className="mb-4 text-sm">
          {error}
        </p>
      ) : null}
      <button
        className={classic ? "contact-form__submit" : "btn"}
        type="submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : classic ? "Submit" : "Send message"}
      </button>
    </form>
  );
}
