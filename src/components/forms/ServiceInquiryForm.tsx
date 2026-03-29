"use client";

import { FormEvent, useState } from "react";
import emailjs from "@emailjs/browser";

type ServiceInquiryFormProps = {
  serviceName: string;
};

export default function ServiceInquiryForm({ serviceName }: ServiceInquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      website: String(formData.get("website") ?? ""),
      message: String(formData.get("message") ?? ""),
      service: serviceName,
    };

    setStatus("sending");
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "",
        payload,
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "" },
      );
      setStatus("sent");
      event.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit} className="card space-y-3 p-6">
      <h3 className="font-display text-2xl">Get a {serviceName} Proposal</h3>
      <input name="name" required placeholder="Your Name" className="w-full rounded-lg border px-4 py-3" />
      <input name="email" type="email" required placeholder="Work Email" className="w-full rounded-lg border px-4 py-3" />
      <input name="website" placeholder="Website URL" className="w-full rounded-lg border px-4 py-3" />
      <textarea
        name="message"
        rows={4}
        required
        placeholder="What growth targets are you working toward?"
        className="w-full rounded-lg border px-4 py-3"
      />
      <button type="submit" disabled={status === "sending"} className="btn-primary w-full">
        {status === "sending" ? "Sending..." : "Request Service Proposal"}
      </button>
      {status === "sent" ? <p className="text-sm text-green-600">Proposal request sent.</p> : null}
      {status === "error" ? <p className="text-sm text-red-600">Please configure EmailJS credentials.</p> : null}
    </form>
  );
}
