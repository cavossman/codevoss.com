"use client";
import { FC, useEffect, useRef, useState } from "react";

// Bots submit almost instantly; people take longer than this to fill the form.
const MIN_FILL_TIME_MS = 3000;

// Random-string spam ("AcnyWcZllLLvBz...") is one unbroken run of characters.
// Limited to ASCII so languages written without spaces aren't rejected.
const isSingleToken = (message: string) =>
  /^[\x21-\x7e]+$/.test(message.trim());

const ContactForm: FC<{ onSubmit?: () => void }> = ({
  onSubmit = () => {},
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [error, setError] = useState("");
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

    fetch("https://hooks.zapier.com/hooks/catch/3768568/qwli1q/", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
      },
      // form_check lets a Zapier filter reject posts sent directly to the webhook.
      body: JSON.stringify({ ...formData, form_check: "passed" }),
    }).then(() => {
      setFormData({
        name: "",
        email: "",
        message: "",
      });
      onSubmit();
    });
  };
  return (
    <form onSubmit={handleSubmit} className="text-black">
      <div className="mb-4">
        <label htmlFor="name" className="block text-sm font-medium text-white">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium text-white">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          required
        />
      </div>

      <div className="mb-4">
        <label
          htmlFor="message"
          className="block text-sm font-medium text-white"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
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
        className="mt-2 w-full py-2 px-4 border border-transparent text-sm font-medium rounded-md text-black bg-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        Submit
      </button>
    </form>
  );
};

export default ContactForm;
