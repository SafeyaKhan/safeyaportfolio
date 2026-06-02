"use client";
import { useState } from "react";

import Image from "next/image";
import BlurredShape from "@/public/images/blurred-shape.svg";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSuccess(true);
        setForm({ name: "", email: "", subject: "", message: "" });
      }
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <section id="contact" className="relative overflow-hidden">
      {/* Background blur shape (kept from CTA) */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -mb-24 ml-20 -translate-x-1/2"
        aria-hidden="true"
      >
        <Image
          className="max-w-none opacity-60"
          src={BlurredShape}
          width={760}
          height={668}
          alt="Blurred shape"
        />
      </div>

      {/* Main container */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          {/* Header */}
          <div className="pb-12 text-center md:pb-16">
            <h2
              className="animate-[gradient_6s_linear_infinite] 
              bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] 
              bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-4xl font-semibold text-transparent md:text-5xl"
            >
              Contact Me
            </h2>

            <p className="mx-auto max-w-2xl text-lg text-indigo-200/60">
              Have an idea, project, or opportunity? Send me a message — I
              usually reply within a day.
            </p>
          </div>

          {/* Form Card (CTA style upgraded) */}
          <div className="mx-auto max-w-3xl">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-transparent via-gray-800/40 to-transparent p-6 shadow-lg backdrop-blur-md md:p-10">
              <form className="space-y-5" onSubmit={handleSubmit}>
                {/* Name + Email */}
                <div className="grid gap-5 md:grid-cols-2">
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="w-full rounded-xl border border-white/10 bg-gray-900/40 px-4 py-3 text-white placeholder-white/40 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20"
                  />

                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    className="w-full rounded-xl border border-white/10 bg-gray-900/40 px-4 py-3 text-white placeholder-white/40 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                {/* Subject */}
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  className="w-full rounded-xl border border-white/10 bg-gray-900/40 px-4 py-3 text-white placeholder-white/40 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20"
                />

                {/* Message */}
                <textarea
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  className="w-full resize-none rounded-xl border border-white/10 bg-gray-900/40 px-4 py-3 text-white placeholder-white/40 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20"
                />

                {/* Button (CTA style preserved) */}
                <button
                  disabled={loading}
                  type="submit"
                  className="btn group w-full bg-gradient-to-t from-indigo-600 to-indigo-500 text-white shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.16)] hover:from-indigo-500 hover:to-indigo-400"
                >
                  <span className="inline-flex items-center">
                    {loading ? "Sending..." : "Send Message"}
                    <span className="ml-2 transition-transform group-hover:translate-x-1">
                      -&gt;
                    </span>
                  </span>
                </button>
                {success && (
                  <p className="text-green-400 text-center">
                    Message sent successfully
                  </p>
                )}
              </form>

              {/* Small CTA footer text */}
              <p className="mt-6 text-center text-sm text-gray-400">
                Prefer email? Reach me at{" "}
                <span className="text-indigo-300">safeyakhan25@gmail.com</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
