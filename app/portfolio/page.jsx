"use client";

import Link from "next/link";

const PROJECTS = [
  {
    name: "Anay Advisory",
    type: "Business Advisory Brand",
    year: "2025",
    title: "Premium consulting brand presence with modern visual authority.",
    description:
      "For Anay Advisory, we focused on building a sharp, professional, and premium digital presence that reflects trust, leadership, and strategic business thinking. The creative direction was centered around a high-end corporate aesthetic with clean layouts, impactful visuals, and brand-focused storytelling.",
    highlights: [
      "Premium brand presentation",
      "Corporate visual direction",
      "Modern website aesthetics",
      "Professional digital identity",
    ],
    accent: "from-yellow-500/20 via-transparent to-transparent",
  },
  {
    name: "Shree Easy Savings and Investment",
    type: "Financial Services Brand",
    year: "2025",
    title: "Trust-driven creative direction for a finance-focused brand identity.",
    description:
      "For Shree Easy Savings and Investment, the focus was on creating a visual experience that communicates trust, stability, professionalism, and clarity. The design language was kept refined and credible, helping the brand feel approachable while maintaining a strong financial-services identity.",
    highlights: [
      "Trust-focused design language",
      "Financial brand positioning",
      "Clean and credible visuals",
      "Professional content presentation",
    ],
    accent: "from-white/10 via-transparent to-transparent",
  },
];

function ProjectPanel({ project, index }) {
  return (
    <section className="group relative min-h-screen snap-start px-6 py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute -inset-6 rounded-[2rem] bg-yellow-500/10 blur-3xl opacity-60 transition duration-700 group-hover:opacity-100" />

          <div
            className={`relative overflow-hidden rounded-[2rem] border border-yellow-500/20 bg-zinc-950/80 p-8 backdrop-blur-xl md:p-10`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${project.accent}`} />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:34px_34px] opacity-10" />
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-yellow-500/10 blur-3xl transition duration-700 group-hover:scale-125" />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full border border-yellow-500/20 bg-yellow-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-yellow-400">
                  Featured Project
                </span>
                <span className="text-sm text-gray-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="mt-10">
                <p className="text-sm uppercase tracking-[0.22em] text-gray-500">
                  {project.type}
                </p>

                <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-5xl">
                  {project.name}
                </h2>

                <p className="mt-6 max-w-2xl text-base leading-8 text-gray-300">
                  {project.title}
                </p>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {project.highlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-black/30 p-4"
                  >
                    <p className="text-sm font-medium text-white">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex items-center justify-between">
                <span className="text-sm font-medium text-yellow-300">
                  Selected client work
                </span>
                <span className="text-3xl text-yellow-400 transition duration-500 group-hover:translate-x-1">
                  →
                </span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-yellow-400">
            {project.year}
          </p>

          <h3 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Creative approach with premium brand storytelling
          </h3>

          <p className="mt-6 text-base leading-8 text-gray-400">
            {project.description}
          </p>

          <div className="mt-8 rounded-3xl border border-yellow-500/20 bg-white/5 p-6">
            <h4 className="text-lg font-semibold text-white">Project Focus</h4>
            <p className="mt-3 leading-8 text-gray-400">
              Our work was guided by a clear objective: to create a strong visual
              identity that feels premium, trustworthy, and aligned with the
              client’s brand positioning. Every detail was designed to support a
              more refined and memorable digital presence.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-yellow-500 px-7 py-3 font-semibold text-black transition hover:bg-yellow-400"
            >
              Work With Us
            </Link>

            <Link
              href="/services"
              className="rounded-full border border-white/15 px-7 py-3 font-semibold text-white transition hover:border-yellow-400/40 hover:text-yellow-300"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-black text-gray-100">
      <main>
        <section className="relative overflow-hidden border-b border-yellow-500/10 px-6 py-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(250,204,21,0.14),transparent_25%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.05),transparent_25%)]" />
          <div className="absolute -top-20 right-0 h-72 w-72 rounded-full bg-yellow-500/10 blur-3xl" />
          <div className="absolute -bottom-20 left-0 h-72 w-72 rounded-full bg-yellow-400/5 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-7xl">
            <span className="inline-flex rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-yellow-400">
              Black Boot Portfolio
            </span>

            <h1 className="mt-6 max-w-5xl text-4xl font-extrabold leading-tight text-white md:text-6xl">
              A refined showcase of
              <span className="block bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 bg-clip-text text-transparent">
                selected client work.
              </span>
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-gray-300 md:text-lg">
              We believe strong portfolios do not need noise. They need clarity,
              quality, and presentation. Here are selected projects we have worked
              on for brands that value trust, strategy, and premium visual identity.
            </p>
          </div>
        </section>

        <div className="snap-y snap-mandatory">
          {PROJECTS.map((project, index) => (
            <ProjectPanel key={project.name} project={project} index={index} />
          ))}
        </div>

        <section className="border-t border-yellow-500/10 px-6 py-20">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Want your brand to be featured here next?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-400">
              Let’s create a premium digital identity and visual presence that
              makes your business look stronger, sharper, and more memorable.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-block rounded-full bg-yellow-500 px-8 py-3 font-semibold text-black transition hover:bg-yellow-400"
            >
              Start Your Project
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}