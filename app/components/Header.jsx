"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (open && menuRef.current) {
      const first = menuRef.current.querySelector("a, button");
      first?.focus?.();
    }
  }, [open]);

  return (
    <header className="w-full sticky top-0 z-50 bg-black/70 backdrop-blur-md border-b border-yellow-500/20">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/bb.png"
            alt="Black Boots"
            width={140}
            height={70}
            className="object-contain drop-shadow-[0_0_12px_rgba(212,175,55,0.6)]"
          />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="text-gray-300 hover:text-yellow-400 transition">
            Home
          </Link>
          <Link href="/services" className="text-gray-300 hover:text-yellow-400 transition">
            Services
          </Link>
          <Link href="/portfolio" className="text-gray-300 hover:text-yellow-400 transition">
            Portfolio
          </Link>
          <Link href="/about" className="text-gray-300 hover:text-yellow-400 transition">
            About Us
          </Link>
          <Link
            href="/contact"
            className="ml-4 bg-yellow-500 text-black px-5 py-2 rounded-full font-semibold hover:bg-yellow-400 transition shadow-[0_0_10px_rgba(212,175,55,0.5)]"
          >
            Start Project
          </Link>
        </nav>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-block bg-yellow-500 text-black px-4 py-2 rounded-md text-sm font-semibold"
          >
            Contact
          </Link>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="p-2 rounded-md bg-white/5 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown (slides from top) */}
      <div
        className="fixed inset-0 z-50 md:hidden"
        aria-hidden={!open}
        style={{ pointerEvents: open ? "auto" : "none" }}
      >
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />

        <aside
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          className={`absolute left-0 top-0 w-full max-h-[85vh] overflow-auto bg-[#0b0b0b] p-6 shadow-xl transform transition-transform duration-300 ease-in-out ${
            open ? "translate-y-0" : "-translate-y-full"
          }`}
          aria-hidden={!open}
        >
          <div className="flex items-center justify-between mb-4">
            <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
              <Image src="/bb.png" alt="Black Boots" width={120} height={60} className="object-contain" />
            </Link>

            <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-2 rounded-md focus:outline-none">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-col gap-4" aria-label="Mobile">
            <Link href="/" onClick={() => setOpen(false)} className="text-gray-300 hover:text-yellow-400 text-base">
              Home
            </Link>
            <Link href="/services" onClick={() => setOpen(false)} className="text-gray-300 hover:text-yellow-400 text-base">
              Services
            </Link>
            <Link href="/portfolio" onClick={() => setOpen(false)} className="text-gray-300 hover:text-yellow-400 text-base">
              Portfolio
            </Link>
            <Link href="/about" onClick={() => setOpen(false)} className="text-gray-300 hover:text-yellow-400 text-base">
              About Us
            </Link>
          </nav>

          <div className="mt-6">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="w-full inline-block bg-yellow-500 text-black px-4 py-3 rounded-full text-center font-semibold"
            >
              Start Project
            </Link>
          </div>
        </aside>
      </div>
    </header>
  );
}