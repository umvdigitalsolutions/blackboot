"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[80vh] md:min-h-screen overflow-hidden bg-black text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.12),transparent_25%)]" />
        <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0b0b0b] to-[#1a1408]" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:px-8 md:grid-cols-2">
          <div className="text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.7, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 flex justify-center md:justify-start"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-36 h-36 sm:w-56 sm:h-56 md:w-72 md:h-72"
              >
                <div className="absolute inset-0 rounded-full bg-yellow-500/20 blur-3xl" />
                <Image
                  src="/bb.png"
                  alt="BLACK BOOTS logo"
                  fill
                  className="object-contain drop-shadow-[0_0_35px_rgba(212,175,55,0.6)]"
                  priority
                  sizes="(min-width: 768px) 280px, 120px"
                />
              </motion.div>
            </motion.div>

            <motion.span
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="inline-block rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1 text-xs text-yellow-300"
            >
              Social Media Video Creator Agency
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.9 }}
              className="mt-4 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl lg:text-6xl"
            >
              We Create Content
              <span className="block text-yellow-400">That Stops the Scroll</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.9 }}
              className="mt-4 max-w-xl text-sm leading-7 text-gray-300 sm:text-base"
            >
              Premium reels, product videos, and social media content crafted to
              make your brand look powerful, modern, and unforgettable.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.9 }}
              className="mt-6 flex flex-col items-center gap-3 sm:flex-row md:items-start"
            >
              <Link
                href="/contact"
                className="w-full rounded-full bg-yellow-500 px-7 py-3 text-center font-semibold text-black transition hover:bg-yellow-400 sm:w-auto"
              >
                Book a Shoot
              </Link>

              <Link
                href="/portfolio"
                className="w-full rounded-full border border-white/20 px-7 py-3 text-center text-white transition hover:border-yellow-400 hover:text-yellow-300 sm:w-auto"
              >
                View Portfolio
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 1.2 }}
            className="relative w-full h-72 sm:h-80 md:h-[520px] overflow-hidden rounded-3xl border border-yellow-500/20 bg-[#111] shadow-[0_0_80px_rgba(212,175,55,0.12)]"
          >
            <Image
              src="/cp3.png"
              alt="Video content creator studio"
              fill
              className="object-cover"
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#0a0a0a] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-yellow-400">
              Our Services
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Content That Builds Brands
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-400">
              We help businesses grow with premium content designed for
              engagement, reach, and strong brand presence.
            </p>
          </div>

          <div className="mt-12 grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
            <div className="rounded-2xl border border-yellow-500/20 bg-white/5 p-6">
              <h3 className="text-xl font-semibold text-yellow-400">
                Instagram Reels
              </h3>
              <p className="mt-3 text-sm leading-6 text-gray-300">
                Short-form videos crafted to capture attention and boost
                engagement.
              </p>
            </div>

            <div className="rounded-2xl border border-yellow-500/20 bg-white/5 p-6">
              <h3 className="text-xl font-semibold text-yellow-400">
                Product Shoots
              </h3>
              <p className="mt-3 text-sm leading-6 text-gray-300">
                Premium product visuals and videos that make your offerings look
                high-value and desirable.
              </p>
            </div>

            <div className="rounded-2xl border border-yellow-500/20 bg-white/5 p-6">
              <h3 className="text-xl font-semibold text-yellow-400">
                Social Media Ads
              </h3>
              <p className="mt-3 text-sm leading-6 text-gray-300">
                Creative ad content built to improve clicks, conversions, and
                brand recall.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-black py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-yellow-400">
                Why Choose Us
              </p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                We Don’t Just Make Videos.
                <span className="block text-yellow-400">We Create Impact.</span>
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-gray-300">
                Our focus is on cinematic quality, strong storytelling, and
                social-first content that helps brands stand out in a crowded
                feed.
              </p>
            </div>

            <div className="grid gap-5 grid-cols-1 sm:grid-cols-2">
              <div className="rounded-2xl border border-yellow-500/20 bg-[#121212] p-6">
                <h3 className="font-semibold text-yellow-400">
                  Creative Direction
                </h3>
                <p className="mt-2 text-sm text-gray-300">
                  We build concepts that match your brand image and audience.
                </p>
              </div>

              <div className="rounded-2xl border border-yellow-500/20 bg-[#121212] p-6">
                <h3 className="font-semibold text-yellow-400">
                  Premium Editing
                </h3>
                <p className="mt-2 text-sm text-gray-300">
                  Smooth transitions, strong color grading, and polished final
                  output.
                </p>
              </div>

              <div className="rounded-2xl border border-yellow-500/20 bg-[#121212] p-6">
                <h3 className="font-semibold text-yellow-400">
                  Platform Focused
                </h3>
                <p className="mt-2 text-sm text-gray-300">
                  Optimized for Instagram, Facebook, YouTube Shorts, and reels.
                </p>
              </div>

              <div className="rounded-2xl border border-yellow-500/20 bg-[#121212] p-6">
                <h3 className="font-semibold text-yellow-400">
                  Luxury Visual Style
                </h3>
                <p className="mt-2 text-sm text-gray-300">
                  Dark, cinematic, modern visuals that make your brand feel
                  premium.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#0b0b0b] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-yellow-400">
              Our Process
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Simple. Strategic. Powerful.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <span className="text-3xl font-bold text-yellow-400">01</span>
              <h3 className="mt-4 text-lg font-semibold">Discovery</h3>
              <p className="mt-2 text-sm text-gray-300">
                We understand your brand, audience, and content goals.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <span className="text-3xl font-bold text-yellow-400">02</span>
              <h3 className="mt-4 text-lg font-semibold">Concept</h3>
              <p className="mt-2 text-sm text-gray-300">
                We create video concepts and storytelling ideas that fit your
                brand.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <span className="text-3xl font-bold text-yellow-400">03</span>
              <h3 className="mt-4 text-lg font-semibold">Production</h3>
              <p className="mt-2 text-sm text-gray-300">
                Professional shoot, setup, direction, and execution.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <span className="text-3xl font-bold text-yellow-400">04</span>
              <h3 className="mt-4 text-lg font-semibold">Delivery</h3>
              <p className="mt-2 text-sm text-gray-300">
                Edited, optimized, and ready-to-post content for your platforms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-black py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 rounded-3xl border border-yellow-500/20 bg-[#111] p-10 text-center grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
            <div>
              <h3 className="text-4xl font-bold text-yellow-400">200+</h3>
              <p className="mt-2 text-sm text-gray-400">Videos Created</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-yellow-400">10+</h3>
              <p className="mt-2 text-sm text-gray-400">Brands Worked With</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-yellow-400">10M+</h3>
              <p className="mt-2 text-sm text-gray-400">Views Generated</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-yellow-400">95%</h3>
              <p className="mt-2 text-sm text-gray-400">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[#0a0a0a] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-yellow-400">
              Testimonials
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              What Clients Say
            </h2>
          </div>

          <div className="mt-12 grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
            <div className="rounded-2xl border border-yellow-500/20 bg-white/5 p-6">
              <p className="text-sm leading-7 text-gray-300">
                “The content quality was outstanding. Our reels looked premium
                and engagement improved immediately.”
              </p>
              <h4 className="mt-4 font-semibold text-yellow-400">
                Shreeyash Gaur
              </h4>
            </div>

            <div className="rounded-2xl border border-yellow-500/20 bg-white/5 p-6">
              <p className="text-sm leading-7 text-gray-300">
                “They understood our brand perfectly and delivered social media
                videos that truly stood out.”
              </p>
              <h4 className="mt-4 font-semibold text-yellow-400">
                Ansh Sehgal
              </h4>
            </div>

            <div className="rounded-2xl border border-yellow-500/20 bg-white/5 p-6">
              <p className="text-sm leading-7 text-gray-300">
                “Professional team, excellent editing, and a very premium visual
                style. Highly recommended.”
              </p>
              <h4 className="mt-4 font-semibold text-yellow-400">
                Sandeep Vardani
              </h4>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-black py-20 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm uppercase tracking-[0.3em] text-yellow-400">
            Ready To Grow?
          </p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
            Let’s Create Content Your Audience Will Remember
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-gray-300">
            From reels to product shoots to social media campaigns, we help
            brands create visual content that looks premium and performs better.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto rounded-full bg-yellow-500 px-8 py-3 font-semibold text-black transition hover:bg-yellow-400 text-center"
            >
              Start Your Project
            </Link>
            <Link
              href="/portfolio"
              className="w-full sm:w-auto rounded-full border border-white/20 px-8 py-3 text-white transition hover:border-yellow-400 hover:text-yellow-300 text-center"
            >
              Explore Our Work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}