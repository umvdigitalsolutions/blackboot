"use client";

import Link from "next/link";

const CONTACT_OPTIONS = [
  {
    title: "Start a Project",
    subtitle: "For serious brand collaborations",
    description:
      "Have a reel campaign, product shoot, or creative content project in mind? Let’s discuss your idea and turn it into a premium visual experience.",
    action: "Book a Discussion",
    href: "mailto:hello@blackboot.in",
  },
  {
    title: "WhatsApp Us",
    subtitle: "Fastest way to connect",
    description:
      "Want a quick conversation about your requirements, pricing, or timeline? Reach out directly and get a faster response for your project.",
    action: "Chat on WhatsApp",
    href: "https://wa.me/919876543210",
  },
  {
    title: "Email Black Boot",
    subtitle: "For detailed briefs and partnerships",
    description:
      "Send your project brief, references, brand details, or collaboration proposal and we’ll get back with the right direction.",
    action: "Send an Email",
    href: "mailto:hello@blackboot.in",
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Discovery",
    text: "We understand your brand, audience, and project vision before planning the creative direction.",
  },
  {
    step: "02",
    title: "Creative Direction",
    text: "We shape the visual language, content angle, and storytelling approach for a premium final output.",
  },
  {
    step: "03",
    title: "Production",
    text: "From reels to product visuals, everything is crafted with cinematic quality and brand clarity.",
  },
  {
    step: "04",
    title: "Delivery",
    text: "You receive polished content that is designed to look strong, feel premium, and perform better.",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-gray-100">
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <section className="relative overflow-hidden rounded-3xl border border-yellow-500/20 bg-gradient-to-br from-zinc-950 via-black to-zinc-900 px-4 py-10 sm:rounded-[2rem] sm:px-6 sm:py-14 md:px-10 lg:px-14">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(250,204,21,0.14),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.05),transparent_25%)]" />
          <div className="absolute -top-16 right-0 h-44 w-44 rounded-full bg-yellow-500/10 blur-3xl sm:-top-20 sm:h-72 sm:w-72" />
          <div className="absolute -bottom-16 left-0 h-44 w-44 rounded-full bg-yellow-400/5 blur-3xl sm:-bottom-20 sm:h-72 sm:w-72" />

          <div className="relative z-10 grid items-center gap-8 sm:gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-yellow-400 sm:px-4 sm:text-xs sm:tracking-[0.22em]">
                Contact Black Boot
              </span>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:mt-6 sm:text-4xl md:text-5xl lg:text-6xl">
                Let’s build something
                <span className="block bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 bg-clip-text text-transparent">
                  bold, cinematic, and unforgettable.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:mt-6 sm:text-base sm:leading-8 md:text-lg">
                Black Boot creates premium reels, product visuals, ad creatives,
                and modern brand storytelling for businesses that want a stronger
                visual presence.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full rounded-full bg-yellow-500 px-7 py-3 text-center font-semibold text-black transition hover:bg-yellow-400 sm:w-auto"
                >
                  WhatsApp Now
                </a>

                <a
                  href="mailto:hello@blackboot.in"
                  className="w-full rounded-full border border-white/15 px-7 py-3 text-center font-semibold text-white transition hover:border-yellow-400/40 hover:text-yellow-300 sm:w-auto"
                >
                  Email Us
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-yellow-500/10 blur-3xl sm:-inset-6 sm:rounded-[2rem]" />

              <div className="relative overflow-hidden rounded-3xl border border-yellow-500/20 bg-white/5 p-6 backdrop-blur-xl sm:rounded-[2rem] sm:p-8">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 via-transparent to-transparent" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:32px_32px] opacity-20" />

                <div className="relative z-10">
                  <p className="text-xs uppercase tracking-[0.18em] text-yellow-400 sm:text-sm sm:tracking-[0.2em]">
                    Quick Contact
                  </p>

                  <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                    Reach out directly
                  </h2>

                  <div className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
                    <div className="rounded-2xl border border-white/10 bg-black/30 p-4 sm:p-5">
                      <p className="text-sm text-gray-400">Email</p>
                      <a
                        href="mailto:hello@blackboot.in"
                        className="mt-2 block break-all text-base font-semibold text-white transition hover:text-yellow-300 sm:text-lg"
                      >
                        hello@blackboot.in
                      </a>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-black/30 p-4 sm:p-5">
                      <p className="text-sm text-gray-400">Phone / WhatsApp</p>
                      <a
                        href="https://wa.me/919876543210"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 block text-base font-semibold text-white transition hover:text-yellow-300 sm:text-lg"
                      >
                        +91 98765 43210
                      </a>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-black/30 p-4 sm:p-5">
                      <p className="text-sm text-gray-400">Availability</p>
                      <h3 className="mt-2 text-base font-semibold text-white sm:text-lg">
                        Open for selected projects
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12 sm:mt-16">
          <div className="mb-6 sm:mb-8">
            <p className="text-xs uppercase tracking-[0.18em] text-yellow-400 sm:text-sm sm:tracking-[0.2em]">
              Get in touch
            </p>
            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              Choose the way you want to connect
            </h2>
          </div>

          <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
            {CONTACT_OPTIONS.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                className="group relative overflow-hidden rounded-3xl border border-yellow-500/20 bg-white/5 p-5 transition duration-500 hover:-translate-y-2 hover:border-yellow-400/40 hover:shadow-2xl hover:shadow-yellow-500/10 sm:rounded-[1.75rem] sm:p-6"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                <div className="relative z-10">
                  <p className="text-xs uppercase tracking-[0.18em] text-yellow-400 sm:text-sm sm:tracking-[0.2em]">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-3 text-xl font-bold text-white sm:mt-4 sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-gray-300 sm:mt-4 sm:leading-7">
                    {item.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between sm:mt-8">
                    <span className="text-sm font-medium text-yellow-300">
                      {item.action}
                    </span>
                    <span className="text-2xl text-yellow-400 transition duration-500 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-3xl border border-yellow-500/20 bg-white/5 p-5 sm:mt-16 sm:rounded-[2rem] sm:p-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-yellow-400 sm:text-sm sm:tracking-[0.2em]">
                Our Process
              </p>
              <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                Simple, sharp, and premium
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
                We keep the process clear so you know exactly how your brand
                project moves from idea to final polished content.
              </p>
            </div>

            <div className="grid gap-4">
              {PROCESS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-white/10 bg-black/30 p-4 sm:p-5"
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    <span className="text-sm font-semibold text-yellow-400">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-gray-400 sm:leading-7">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-12 grid gap-4 sm:mt-16 sm:gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-yellow-500/20 bg-white/5 p-5 sm:p-6">
            <p className="text-sm text-gray-400">Creative Direction</p>
            <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
              Premium Ideas
            </h3>
          </div>

          <div className="rounded-2xl border border-yellow-500/20 bg-white/5 p-5 sm:p-6">
            <p className="text-sm text-gray-400">Execution</p>
            <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
              Cinematic Quality
            </h3>
          </div>

          <div className="rounded-2xl border border-yellow-500/20 bg-white/5 p-5 sm:p-6">
            <p className="text-sm text-gray-400">Outcome</p>
            <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
              Brand Impact
            </h3>
          </div>
        </section>

        <section className="mt-12 text-center sm:mt-16">
          <p className="text-xs uppercase tracking-[0.2em] text-yellow-400 sm:text-sm sm:tracking-[0.22em]">
            Explore more
          </p>
          <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
            See our services and selected work
          </h2>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link
              href="/services"
              className="w-full rounded-full border border-white/15 px-7 py-3 font-semibold text-white transition hover:border-yellow-400/40 hover:text-yellow-300 sm:w-auto"
            >
              View Services
            </Link>

            <Link
              href="/portfolio"
              className="w-full rounded-full bg-yellow-500 px-7 py-3 font-semibold text-black transition hover:bg-yellow-400 sm:w-auto"
            >
              View Portfolio
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}