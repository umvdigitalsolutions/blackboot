import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 border-t border-yellow-500/20">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-4">

        {/* Logo & About */}
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/bb.png"
              alt="Black Boots"
              width={50}
              height={50}
              className="drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]"
            />
            <h3 className="text-xl font-semibold text-white">Black Boots</h3>
          </div>

          <p className="mt-4 text-sm leading-6 text-gray-400">
            We create cinematic reels, product videos, and social media content
            that helps brands stand out and grow online.
          </p>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold">Services</h4>
          <ul className="mt-4 space-y-2 text-sm text-gray-400">
            <li>Instagram Reels Creation</li>
            <li>Product Video Shoot</li>
            <li>Social Media Ads</li>
            <li>Content Strategy</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm text-gray-400">
            <li>
              <Link href="/" className="hover:text-yellow-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/portfolio" className="hover:text-yellow-400 transition">
                Portfolio
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-yellow-400 transition">
                Services
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-yellow-400 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold">Contact</h4>
          <p className="mt-4 text-sm text-gray-400">
            hello@blackboots.com
          </p>
          <p className="mt-2 text-sm text-gray-400">
            +91 9818994463
          </p>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-yellow-500/20">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">

          <p>© {new Date().getFullYear()} Black Boots. All rights reserved.</p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-yellow-400">Instagram</Link>
            <Link href="#" className="hover:text-yellow-400">YouTube</Link>
            <Link href="#" className="hover:text-yellow-400">LinkedIn</Link>
          </div>

        </div>
      </div>
    </footer>
  );
}