import Logo from "./logo";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative border-t border-gray-800/40 bg-[#0B0F19] text-gray-300">
      {/* Glow / background accent */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-40 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-indigo-600/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-6 py-14">
        {/* TOP GRID */}
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <Logo />
            </div>

            <p className="text-sm leading-relaxed text-gray-400">
              Frontend Developer crafting modern React Native & React.js
              experiences with clean UI and performance focus.
            </p>

            {/* Socials */}
            <div className="mt-5 flex gap-3">
              <a
                href="https://www.linkedin.com/in/safeyasiddiqui/"
                target="_blank"
                className="rounded-full border border-gray-700 p-2 hover:border-indigo-500 hover:bg-indigo-500/10 transition"
              >
                <Image
                  src="/images/linkedin2.png"
                  alt="LinkedIn"
                  width={18}
                  height={18}
                />
              </a>

              <a
                href="https://github.com/SafeyaKhan?tab=repositories"
                target="_blank"
                className="rounded-full border border-gray-700 p-2 hover:border-indigo-500 hover:bg-indigo-500/10 transition"
              >
                <Image
                  src="/images/github-sign.png"
                  alt="GitHub"
                  width={18}
                  height={18}
                />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a className="hover:text-indigo-400 transition" href="#home">
                  Home
                </a>
              </li>
              <li>
                <a className="hover:text-indigo-400 transition" href="#skills">
                  Skills
                </a>
              </li>
              <li>
                <a
                  className="hover:text-indigo-400 transition"
                  href="#projects"
                >
                  Projects
                </a>
              </li>
              <li>
                <a className="hover:text-indigo-400 transition" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Projects */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">Projects</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-indigo-400 transition">Myntra Clone</li>
              <li className="hover:text-indigo-400 transition">
                Property Pulse
              </li>
              <li className="hover:text-indigo-400 transition">
                FinWallet App
              </li>
              <li className="hover:text-indigo-400 transition">
                E-commerce App
              </li>
              <li className="hover:text-indigo-400 transition">Todo App</li>
              <li className="hover:text-indigo-400 transition">
                Job Tracker App
              </li>
              <li className="hover:text-indigo-400 transition"></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">
              Get in Touch
            </h4>

            <p className="text-sm text-gray-400">Dubai, UAE</p>

            <p className="mt-2 text-sm text-gray-400">
              Open for React Native/ React.js Frontend roles
            </p>

            <a
              href="mailto:safeyakhan25@gmail.com"
              className="mt-4 inline-block text-sm text-indigo-400 hover:text-indigo-300 transition"
            >
              safeyakhan25@gmail.com
            </a>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 border-t border-gray-800/50 pt-6 text-xs text-gray-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Safeya Siddiqui. All rights reserved.
          </p>

          {/* <div className="flex gap-4">
            <a href="#0" className="hover:text-indigo-400 transition">
              Privacy Policy
            </a>
            <a href="#0" className="hover:text-indigo-400 transition">
              Terms
            </a>
          </div> */}
        </div>
      </div>
    </footer>
  );
}
