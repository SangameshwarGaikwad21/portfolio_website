
"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { BorderBeam } from "@/components/ui/border-beam";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "sangamgaikwad214@gmail.com",
    link: "mailto:sangamgaikwad214@gmail.com",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Pune, Maharashtra, India",
    link: "#contact",
  },
];

export default function ContactPage() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSending(true);
    setStatus("");
    setIsSuccess(false);

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      subject: String(formData.get("subject") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
      website: String(formData.get("website") ?? "").trim(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result: {
        error?: string;
        message?: string;
      } = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to send your message."
        );
      }

      setIsSuccess(true);
      setStatus(result.message || "Message sent successfully!");
      form.reset();
    } catch (error) {
      setIsSuccess(false);

      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSending(false);
    }
  }

  const inputClassName =
    "w-full rounded-xl border border-orange-400/15 bg-[#08050b] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10";

  return (
    <section
      id="contact"
      className="relative w-full scroll-mt-24 overflow-hidden bg-[#05030a] px-4 py-16 text-white sm:px-8 sm:py-20 lg:px-12"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-purple-700/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 top-1/2 h-96 w-96 rounded-full bg-orange-600/10 blur-[130px]" />

      <div className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-red-700/10 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center sm:mb-12"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-orange-500" />
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-400">
              Get In Touch
            </p>
            <span className="h-px w-10 bg-orange-500" />
          </div>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Let&apos;s Work{" "}
            <span className="bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
              Together.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
            Have a project, an idea, or just want to connect? Send me a message.
            I&apos;ll get back to you as soon as possible.
          </p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {/* Introduction Card */}
            <div className="group rounded-2xl border border-orange-400/15 bg-[#100b13]/95 p-5 transition-all duration-300 hover:border-orange-400/40">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-orange-500">
                <MessageCircle className="h-5 w-5 text-white" />
              </div>

              <h3 className="text-xl font-bold text-white">
                Let&apos;s start a conversation
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                Whether you have a project idea, an opportunity, or simply want
                to talk about technology, I&apos;m always happy to connect.
              </p>
            </div>

            {/* Contact Information */}
            {contactInfo.map((item) => {
              const Icon = item.icon;

              return (
                <motion.a
                  key={item.title}
                  href={item.link}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex items-center gap-4 rounded-2xl border border-orange-400/15 bg-[#100b13]/95 p-4 transition-all duration-300 hover:border-orange-400/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400 transition duration-300 group-hover:bg-orange-500/20">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-gray-500">
                      {item.title}
                    </p>

                    <p className="break-all text-sm font-medium text-gray-200">
                      {item.value}
                    </p>
                  </div>

                  {item.title === "Email" && (
                    <ExternalLink className="ml-auto h-4 w-4 shrink-0 text-gray-500 transition group-hover:text-orange-400" />
                  )}
                </motion.a>
              );
            })}

            {/* Social Links */}
            <div className="flex gap-3 pt-1">
              <motion.a
                href="https://github.com/SangameshwarGaikwad21"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                whileHover={{ y: -4, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-400/15 bg-[#100b13] text-white transition-all duration-300 hover:border-orange-400/50 hover:bg-orange-500/10 hover:text-orange-400"
              >
                <SiGithub className="h-5 w-5" />
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/sangameshwar-gaikwad-a83426340/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                whileHover={{ y: -4, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-400/15 bg-[#100b13] transition-all duration-300 hover:border-[#0A66C2]/50 hover:bg-[#0A66C2]/10"
              >
                <FaLinkedin className="h-5 w-5 text-[#0A66C2]" />
              </motion.a>
            </div>
          </motion.div>

          {/* Right Side: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl border border-orange-400/15 bg-[#100b13]/95 p-5 shadow-2xl sm:p-6"
          >
            <form
              onSubmit={handleSubmit}
              className="relative space-y-4"
            >
              {/* Honeypot Anti-Spam Field */}
              <div
                className="absolute -left-[10000px]"
                aria-hidden="true"
              >
                <label htmlFor="website">
                  Leave this field empty
                </label>

                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-200"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={100}
                  placeholder="Enter your name"
                  className={inputClassName}
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-200"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  placeholder="Enter your email"
                  className={inputClassName}
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium text-gray-200"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  minLength={3}
                  maxLength={200}
                  placeholder="Project, opportunity, or just saying hello"
                  className={inputClassName}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-gray-200"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={5000}
                  placeholder="Tell me about your project..."
                  className={`${inputClassName} resize-y`}
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSending}
                whileHover={{
                  scale: isSending ? 1 : 1.02,
                }}
                whileTap={{
                  scale: isSending ? 1 : 0.98,
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-900/20 transition-all duration-300 hover:from-red-500 hover:to-orange-500 hover:shadow-orange-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />

                {isSending ? "Sending..." : "Send Message"}
              </motion.button>

              {/* Success / Error Message */}
              {status && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm ${
                    isSuccess
                      ? "text-emerald-400"
                      : "text-rose-400"
                  }`}
                >
                  {status}
                </p>
              )}
            </form>

            {/* Border Beam */}
            <BorderBeam
              duration={10}
              size={250}
              className="from-transparent via-orange-500 to-transparent"
            />

            <BorderBeam
              duration={10}
              delay={5}
              size={250}
              borderWidth={2}
              className="from-transparent via-red-500 to-transparent"
            />
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-gray-500"
        >
          © {new Date().getFullYear()} Sangam. Built with Next.js & ❤️
        </motion.div>
      </div>
    </section>
  );
}
