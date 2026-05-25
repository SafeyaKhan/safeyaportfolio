"use client";

import Link from "next/link";
import Logo from "./logo";

export default function Header() {
  return (
    <header className="z-30 mt-2 w-full md:mt-5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-14 items-center justify-between rounded-2xl bg-gray-900/90 px-5 shadow-lg backdrop-blur-md border border-gray-800">
          <div className="flex items-center text-white font-bold text-lg">
            <Logo />
          </div>

          <ul className="hidden md:flex items-center gap-2 text-sm">
            {[
              { name: "Home", link: "/" },
              { name: "Skills", link: "#skills" },
              { name: "Projects", link: "#projects" },
              { name: "Contact", link: "#contact" },
            ].map((item) => (
              <li key={item.name}>
                <Link
                  href={item.link}
                  className="px-4 py-2 rounded-full text-gray-300 hover:text-white hover:bg-gray-800 transition-all duration-200"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="btn group mb-4 w-full bg-gradient-to-t from-indigo-600 to-indigo-500 bg-[length:100%_100%] bg-[bottom] text-white shadow-[inset_0px_1px_0px_0px_--theme(--color-white/.16)] hover:bg-[length:100%_150%] sm:mb-0 sm:w-auto">
            <Link href="#contact" className="relative inline-flex items-center">
              Hire Me
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
