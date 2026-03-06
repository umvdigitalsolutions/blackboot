"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

const SERVICES = [
  {
    title: "Instagram Reels Creation",
    shortDesc:
      "Short-form cinematic reels tailored to grow your audience and boost engagement.",
    fullDesc:
      "We create high-quality Instagram reels designed to capture attention instantly. From concept planning and scripting to cinematic editing, subtitles, music sync, transitions, and branding, every reel is built to improve reach, engagement, and audience retention.",
    deliverables: [
      "Creative reel concepts",
      "Cinematic editing",
      "Text overlays and subtitles",
      "Music sync and transitions",
      "Branding integration",
      "Export-ready reel delivery",
    ],
  },
  {
    title: "Product Video Shoot",
    shortDesc:
      "High-quality product videos for e-commerce, hero pages, and promos.",
    fullDesc:
      "Our product video shoots are designed to make your products look premium and conversion-focused. We capture close-up details, texture, usage, lighting aesthetics, and polished edits that work perfectly for websites, ad creatives, and social media campaigns.",
    deliverables: [
      "Product showcase shoots",
      "Close-up detail shots",
      "Lifestyle product visuals",
      "Hero video editing",
      "Promo-ready exports",
      "Social media cutdowns",
    ],
  },
  {
    title: "Social Media Ads",
    shortDesc:
      "Optimised ad creatives for high click-through and conversion rates.",
    fullDesc:
      "We create ad creatives with strong hooks, persuasive storytelling, and platform-optimised structure. These ads are built not just to look good but to improve watch time, click-through rates, and conversions across Meta and Instagram campaigns.",
    deliverables: [
      "Ad creative concepts",
      "Hook-based video edits",
      "Platform-ready dimensions",
      "CTA-focused storytelling",
      "Performance visuals",
      "Campaign-ready delivery",
    ],
  },
  {
    title: "Content Strategy",
    shortDesc:
      "Planning, scripting and content calendars to keep your channels consistent.",
    fullDesc:
      "A strong content strategy helps your brand stay consistent and intentional online. We help define content pillars, monthly ideas, scripting direction, posting flow, and campaign concepts so your brand communicates clearly and grows with purpose.",
    deliverables: [
      "Monthly content planning",
      "Content pillars",
      "Script direction",
      "Campaign ideas",
      "Content calendar support",
      "Brand messaging alignment",
    ],
  },
];

function ServiceCard({ service, isOpen, onClick }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const transition = useMemo(
    () => ({
      layout: { duration: 0.55, type: "spring", bounce: 0.18 },
      default: { duration: 0.3, ease: "easeOut" },
    }),
    []
  );

  const handleMouseMove = (e) => {
    if (isOpen) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * 10; // left-right tilt
    const rotateX = (0.5 - py) * 10; // top-bottom tilt

    setRotate({
      x: rotateX,
      y: rotateY,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      layout
      transition={transition}
      className={isOpen ? "lg:col-span-2" : "lg:col-span-1"}
    >
      <motion.div
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: isOpen ? 0 : rotate.x,
          rotateY: isOpen ? 0 : rotate.y,
          y: isOpen ? -4 : 0,
          scale: isOpen ? 1.01 : 1,
        }}
        whileHover={{
          boxShadow: "0 20px 60px rgba(250, 204, 21, 0.12)",
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        style={{
          transformStyle: "preserve-3d",
        }}
        className={`group relative h-full cursor-pointer overflow-hidden rounded-2xl border p-6 ${
          isOpen
            ? "border-yellow-400 bg-zinc-900/95"
            : "border-yellow-500/20 bg-white/5"
        }`}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-yellow-400/10 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

        <motion.div
          className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-yellow-400/10 blur-3xl"
          animate={{
            x: isOpen ? 10 : rotate.y * 2,
            y: isOpen ? -6 : -rotate.x * 2,
            scale: isOpen ? 1.15 : 1,
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        />

        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(250,204,21,0.12), transparent 45%)",
            transform: "translateZ(30px)",
          }}
          animate={{
            background: `radial-gradient(circle at ${
              50 + rotate.y * 3
            }% ${50 - rotate.x * 3}%, rgba(250,204,21,0.14), transparent 45%)`,
          }}
        />

        <motion.div layout className="relative z-10">
          <div className="flex items-start justify-between gap-3">
            <motion.div layout style={{ transform: "translateZ(34px)" }}>
              <motion.h3
                layout
                className="text-lg font-semibold text-white md:text-xl"
              >
                {service.title}
              </motion.h3>

              <motion.p
                layout
                className="mt-3 text-sm leading-6 text-gray-300"
              >
                {service.shortDesc}
              </motion.p>
            </motion.div>

            <motion.span
              animate={{ rotate: isOpen ? 45 : 0, scale: isOpen ? 1.08 : 1 }}
              transition={{ duration: 0.25 }}
              className="mt-1 shrink-0 text-2xl text-yellow-400"
              style={{ transform: "translateZ(42px)" }}
            >
              +
            </motion.span>
          </div>

          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                key="expanded-content"
                initial={{ height: 0, opacity: 0, y: 8 }}
                animate={{ height: "auto", opacity: 1, y: 0 }}
                exit={{ height: 0, opacity: 0, y: 6 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <motion.div
                  layout
                  className="mt-5 border-t border-white/10 pt-5"
                  style={{ transform: "translateZ(22px)" }}
                >
                  <p className="text-sm leading-7 text-gray-400">
                    {service.fullDesc}
                  </p>

                  <div className="mt-5">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-yellow-400">
                      What’s Included
                    </h4>

                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {service.deliverables.map((item, idx) => (
                        <motion.div
                          key={item}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22, delay: idx * 0.04 }}
                          className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300"
                        >
                          <span className="mr-2 text-yellow-400">✦</span>
                          {item}
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/contact"
                      onClick={(e) => e.stopPropagation()}
                      className="rounded-full bg-yellow-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-yellow-400"
                    >
                      Enquire Now
                    </Link>

                    <button
                      type="button"
                      onClick={(e) => e.stopPropagation()}
                      className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-yellow-400/40 hover:text-yellow-300"
                    >
                      View Portfolio
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function ServicesPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-black text-gray-100">
      <main className="mx-auto max-w-7xl px-6 py-20">
        <section className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold text-white md:text-5xl">
            Our Services
          </h1>
          <p className="mt-4 text-lg text-gray-300">
            We craft cinematic reels, product videos, and ad creatives that help
            brands stand out and convert.
          </p>
        </section>

        <motion.section
          layout
          className="mt-16 grid auto-rows-fr gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              isOpen={openIndex === index}
              onClick={() => handleToggle(index)}
            />
          ))}
        </motion.section>

        <div className="mt-14 text-center">
          <Link
            href="/contact"
            className="inline-block rounded-full bg-yellow-500 px-6 py-3 font-semibold text-black transition hover:bg-yellow-400"
          >
            Start Your Project
          </Link>
        </div>
      </main>
    </div>
  );
}