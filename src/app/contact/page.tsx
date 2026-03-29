import type { Metadata } from "next";
import ContactForm from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact NexRank for growth strategy and execution.",
};

export default function ContactPage() {
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL;
  const mapsEmbedUrl = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL;
  const whatsAppNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923000000000";

  return (
    <section className="section-space">
      <div className="container-main grid gap-8 lg:grid-cols-2">
        <ContactForm />
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="font-display text-3xl">Book a Call</h2>
            <p className="mt-2 text-slate-600">Use our calendar below to schedule a strategy session.</p>
            {calendlyUrl ? (
              <iframe
                src={calendlyUrl}
                title="Calendly booking"
                className="mt-4 h-72 w-full rounded-lg border"
                loading="lazy"
              />
            ) : (
              <div className="mt-4 rounded-lg bg-slate-100 p-4 text-sm text-slate-600">
                Add `NEXT_PUBLIC_CALENDLY_URL` in `.env.local` to show your live booking calendar.
              </div>
            )}
          </div>
          <div className="card p-6">
            <h2 className="font-display text-3xl">Visit Us</h2>
            {mapsEmbedUrl ? (
              <iframe
                src={mapsEmbedUrl}
                title="Office location map"
                className="mt-4 h-56 w-full rounded-lg border"
                loading="lazy"
              />
            ) : (
              <div className="mt-4 rounded-lg bg-slate-100 p-4 text-sm text-slate-600">
                Add `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` in `.env.local` to display your office map.
              </div>
            )}
            <a href={`https://wa.me/${whatsAppNumber}`} className="btn-secondary mt-4">
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
