"use client";
import { useEffect, useRef, useState } from "react";

// Bots submit almost instantly; people take longer than this to fill the form.
const MIN_FILL_TIME_MS = 3000;

// Random-string spam ("AcnyWcZllLLvBz...") is one unbroken run of characters.
// Limited to ASCII so languages written without spaces aren't rejected.
const isSingleToken = (message: string) =>
  /^[\x21-\x7e]+$/.test(message.trim());

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const honeypotRef = useRef<HTMLInputElement>(null);
  const mountedAt = useRef(0);

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Failures show an error instead of being dropped silently, so a real
    // person who trips a check can just submit again.
    if (honeypotRef.current?.value) {
      honeypotRef.current.value = "";
      setError("Something went wrong. Please submit again.");
      return;
    }
    if (Date.now() - mountedAt.current < MIN_FILL_TIME_MS) {
      setError("That was quick! Please wait a moment and submit again.");
      return;
    }
    if (isSingleToken(formData.message)) {
      setError("Please add a little more detail to your message.");
      return;
    }
    setError("");
    setStatus("sending");

    fetch("https://hooks.zapier.com/hooks/catch/3768568/qwli1q/", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
      },
      // form_check lets a Zapier filter reject posts sent directly to the webhook.
      body: JSON.stringify({ ...formData, form_check: "passed" }),
    })
      .then((response) => {
        if (!response.ok) throw new Error(`Webhook returned ${response.status}`);
        setFormData({ name: "", email: "", message: "" });
        setStatus("sent");
      })
      .catch(() => {
        setStatus("idle");
        setError("Your message didn't send. Please try again.");
      });
  };

  if (status === "sent") {
    return (
      <div role="status">
        <h3>Thanks, we have your message</h3>
        <p className="mt-2 text-muted">We&apos;ll reply by email.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <label htmlFor="name" className="block font-medium">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
          className="field"
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="email" className="block font-medium">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
          className="field"
          required
        />
      </div>

      <div className="mb-4">
        <label
          htmlFor="message"
          className="block font-medium"
        >
          What can we help with?
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className="field"
          required
        />
      </div>

      {/* Honeypot: hidden from people, filled in by bots. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Leave this field blank
          <input
            ref={honeypotRef}
            type="text"
            name="contact_reference"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      {error && (
        <p role="alert" className="mb-2 text-sm text-red-400">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn mt-2 w-full disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
};

export default ContactForm;
