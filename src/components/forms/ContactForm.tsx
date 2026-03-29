"use client";

import { FormEvent, useState } from "react";
import emailjs from "@emailjs/browser";

const initialState = {
  name: "",
  email: "",
  phone: "",
  service: "SEO",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "",
        form,
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "" },
      );
      setStatus("sent");
      setForm(initialState);
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-6">
      <h2 className="font-display text-3xl">Start Your Growth Project</h2>
      <input
        required
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="Full Name"
        className="w-full rounded-lg border px-4 py-3"
      />
      <input
        required
        type="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        placeholder="Business Email"
        className="w-full rounded-lg border px-4 py-3"
      />
      <input
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        placeholder="Phone Number"
        className="w-full rounded-lg border px-4 py-3"
      />
      <select
        value={form.service}
        onChange={(e) => setForm({ ...form, service: e.target.value })}
        className="w-full rounded-lg border px-4 py-3"
      >
        <option>SEO</option>
        <option>Paid Ads</option>
        <option>Social Media</option>
        <option>Web Development</option>
        <option>Content Marketing</option>
      </select>
      <textarea
        required
        rows={5}
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        placeholder="Tell us about your goals"
        className="w-full rounded-lg border px-4 py-3"
      />
      <button type="submit" disabled={status === "sending"} className="btn-primary w-full">
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>
      {status === "sent" ? <p className="text-sm text-green-600">Message sent successfully.</p> : null}
      {status === "error" ? <p className="text-sm text-red-600">Please add valid EmailJS keys.</p> : null}
    </form>
  );
}
