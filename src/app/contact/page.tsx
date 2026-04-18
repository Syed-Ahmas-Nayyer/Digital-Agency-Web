import type { Metadata } from "next";
import ContactForm from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Supreme Tech Systems",
  description: "Contact Supreme Tech Systems for growth strategy and execution.",
};

export default function ContactPage() {
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL;
  // Default Austin and Lahore map embeds if envs are missing
  const usaMapUrl = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_USA || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3440.7303350106203!2d-97.74542362443224!3d30.273215274808386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8644b50937a4e6db%3A0xe247734891b2c4e!2s1401%20Lavaca%20St%2C%20Austin%2C%20TX%2078701!5e0!3m2!1sen!2sus!4v1713444400000!5m2!1sen!2sus";
  const pakistanMapUrl = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_PAKISTAN || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.3734000106203!2d74.3411000!3d31.5085000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919046000000000%3A0x0000000000000000!2sGulberg%20III%2C%20Lahore!5e0!3m2!1sen!2spk!4v1713444400000!5m2!1sen!2spk";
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
            {usaMapUrl || pakistanMapUrl ? (
              <div className="mt-4 grid gap-4">
                {usaMapUrl ? (
                  <div>
                    <p className="mb-2 text-sm font-semibold text-slate-700">USA Office</p>
                    <iframe src={usaMapUrl} title="USA office location map" className="h-56 w-full rounded-lg border" loading="lazy" />
                  </div>
                ) : null}
                {pakistanMapUrl ? (
                  <div>
                    <p className="mb-2 text-sm font-semibold text-slate-700">Pakistan Office</p>
                    <iframe
                      src={pakistanMapUrl}
                      title="Pakistan office location map"
                      className="h-56 w-full rounded-lg border"
                      loading="lazy"
                    />
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="mt-4 rounded-lg bg-slate-100 p-4 text-sm text-slate-600">
                Add `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_USA` and `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_PAKISTAN` in
                `.env.local` to display office maps.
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
