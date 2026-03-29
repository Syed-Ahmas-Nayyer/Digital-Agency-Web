const logos = ["CloudNova", "PixelNest", "Finlytics", "BoldCart", "TaskLoop", "VentureArc"];

export default function SocialProof() {
  return (
    <section className="py-10">
      <div className="container-main">
        <p className="mb-5 text-center text-sm font-medium uppercase tracking-[0.14em] text-slate-500">
          Trusted by modern teams
        </p>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {logos.map((logo) => (
            <div
              key={logo}
              className="flex h-14 items-center justify-center rounded-lg border bg-slate-50 px-4 text-sm font-semibold text-slate-500 grayscale"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
