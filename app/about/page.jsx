"use client";

import Link from "next/link";

export default function AboutPage() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-yellow-500/20 bg-gradient-to-br from-zinc-950 via-black to-zinc-900 px-6 py-24 md:px-12 lg:px-16">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(250,204,21,0.14),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.05),transparent_25%)]" />

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-16 right-0 h-72 w-72 rounded-full bg-yellow-500/10 blur-3xl animate-pulse" />
        <div className="absolute -bottom-20 left-0 h-72 w-72 rounded-full bg-yellow-400/5 blur-3xl animate-pulse [animation-delay:800ms]" />
        <div className="absolute top-1/3 left-1/3 h-56 w-56 rounded-full bg-white/5 blur-3xl animate-pulse [animation-delay:1400ms]" />
      </div>

      <div className="pointer-events-none absolute inset-0">
        <span className="absolute left-[8%] top-[18%] h-2 w-2 rounded-full bg-yellow-400/50 animate-[floatY_7s_ease-in-out_infinite]" />
        <span className="absolute left-[18%] top-[70%] h-1.5 w-1.5 rounded-full bg-white/40 animate-[floatY_9s_ease-in-out_infinite]" />
        <span className="absolute left-[32%] top-[28%] h-2.5 w-2.5 rounded-full bg-yellow-300/40 animate-[floatY_8s_ease-in-out_infinite]" />
        <span className="absolute left-[48%] top-[82%] h-1.5 w-1.5 rounded-full bg-white/30 animate-[floatY_10s_ease-in-out_infinite]" />
        <span className="absolute left-[64%] top-[24%] h-2 w-2 rounded-full bg-yellow-400/40 animate-[floatY_6.5s_ease-in-out_infinite]" />
        <span className="absolute left-[76%] top-[62%] h-2.5 w-2.5 rounded-full bg-white/25 animate-[floatY_11s_ease-in-out_infinite]" />
        <span className="absolute left-[88%] top-[32%] h-1.5 w-1.5 rounded-full bg-yellow-300/50 animate-[floatY_8.5s_ease-in-out_infinite]" />
      </div>

      <div className="relative z-10 grid items-center gap-14 lg:grid-cols-2">

        <div>
          <span className="inline-flex rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-yellow-400 backdrop-blur-sm">
            Established 2024
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
            Black Boot
            <span className="block bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 bg-clip-text text-transparent">
              Cinematic Content. Powerful Brand Presence.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
            Founded in 2024, Black Boot is a modern creative studio focused on
            crafting premium visual content that helps brands look sharper,
            feel stronger, and connect deeper with their audience.
          </p>

          <p className="mt-4 max-w-2xl text-base leading-8 text-gray-400">
            From cinematic reels and product shoots to ad creatives and brand
            storytelling, we create content that is visually striking and
            strategically built for engagement, growth, and impact.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-yellow-500 px-7 py-3 font-semibold text-black transition hover:scale-[1.02] hover:bg-yellow-400"
            >
              Start Your Project
            </Link>

            <Link
              href="/services"
              className="rounded-full border border-white/15 px-7 py-3 font-semibold text-white transition hover:border-yellow-400/40 hover:text-yellow-300"
            >
              Explore Services
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-[2rem] bg-yellow-500/10 blur-3xl animate-pulse" />

          <div className="relative overflow-hidden rounded-[2rem] border border-yellow-500/20 bg-white/5 p-8 backdrop-blur-xl">

            <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 via-transparent to-transparent" />

            <div className="relative z-10">

              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-yellow-400">
                    Creative Studio
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-white">
                    Building modern visual stories
                  </h3>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-yellow-500/20 bg-yellow-500/10 text-2xl text-yellow-400 shadow-lg shadow-yellow-500/10">
                  ✦
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">

                <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                  <p className="text-sm text-gray-400">Focus</p>
                  <h4 className="mt-2 text-lg font-semibold text-white">
                    Premium Reels
                  </h4>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                  <p className="text-sm text-gray-400">Speciality</p>
                  <h4 className="mt-2 text-lg font-semibold text-white">
                    Product Shoots
                  </h4>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                  <p className="text-sm text-gray-400">Approach</p>
                  <h4 className="mt-2 text-lg font-semibold text-white">
                    Visual Strategy
                  </h4>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                  <p className="text-sm text-gray-400">Goal</p>
                  <h4 className="mt-2 text-lg font-semibold text-white">
                    Brand Growth
                  </h4>
                </div>

              </div>

              <div className="mt-6 rounded-2xl border border-yellow-500/20 bg-yellow-500/10 p-5">
                <p className="text-sm leading-7 text-gray-200">
                  We blend creativity, storytelling, and digital strategy to
                  help brands create a memorable presence across social media,
                  ads, and digital platforms.
                </p>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}