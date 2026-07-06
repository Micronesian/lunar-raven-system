import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, ExternalLink } from "lucide-react";

const contactDetails = [
  {
    icon: MapPin,
    label: "Address",
    value: "123 College Avenue, Academic District, City – 560001",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 80 1234 5678",
    href: "tel:+918012345678",
  },
  {
    icon: Mail,
    label: "Email",
    value: "admissions@college.edu",
    href: "mailto:admissions@college.edu",
  },
  {
    icon: Clock,
    label: "Office Hours",
    value: "Mon – Fri: 9:00 AM – 5:00 PM",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function ContactInfoSection() {
  return (
    <section
      id="contact"
      className="w-full"
      style={{ backgroundColor: "#ffffff" }}
    >
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:mb-16"
        >
          <span
            className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest"
            style={{
              fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
              color: "#5645d4",
              letterSpacing: "1px",
            }}
          >
            Reach Us
          </span>
          <h2
            className="text-3xl font-semibold tracking-tight md:text-4xl"
            style={{
              fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
              color: "#1a1a1a",
              lineHeight: 1.15,
              letterSpacing: "-0.5px",
            }}
          >
            Contact Information
          </h2>
          <p
            className="mt-3 max-w-xl text-base leading-relaxed"
            style={{
              fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
              color: "#5d5b54",
            }}
          >
            Have questions about admissions, courses, or campus life? We’re here
            to help — reach out through any of the channels below.
          </p>
        </motion.div>

        {/* Contact cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-5 sm:grid-cols-2"
        >
          {contactDetails.map((detail) => {
            const Icon = detail.icon;
            const isLink = !!detail.href;
            const Wrapper = isLink ? motion.a : motion.div;
            const wrapperProps = isLink
              ? {
                  href: detail.href,
                  target: detail.href.startsWith("http") ? "_blank" : undefined,
                  rel: detail.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined,
                }
              : {};

            return (
              <Wrapper
                key={detail.label}
                variants={item}
                whileHover={{
                  y: -2,
                  boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="group flex items-start gap-4 rounded-xl border bg-white p-6 transition-colors duration-200"
                style={{
                  borderColor: "#e5e3df",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                }}
                {...wrapperProps}
              >
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg"
                  style={{ backgroundColor: "#e6e0f5" }}
                >
                  <Icon
                    className="h-5 w-5"
                    style={{ color: "#3a2a99" }}
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{
                      fontFamily:
                        "'Notion Sans', Inter, Roboto, Arial, sans-serif",
                      color: "#bbb8b1",
                      letterSpacing: "1px",
                    }}
                  >
                    {detail.label}
                  </p>
                  <p
                    className="mt-1 text-base font-medium"
                    style={{
                      fontFamily:
                        "'Notion Sans', Inter, Roboto, Arial, sans-serif",
                      color: "#1a1a1a",
                    }}
                  >
                    {detail.value}
                  </p>
                  {isLink && (
                    <span
                      className="mt-2 inline-flex items-center gap-1 text-sm font-medium"
                      style={{
                        fontFamily:
                          "'Notion Sans', Inter, Roboto, Arial, sans-serif",
                        color: "#0075de",
                      }}
                    >
                      {detail.href.startsWith("mailto:")
                        ? "Send email"
                        : detail.href.startsWith("tel:")
                        ? "Call now"
                        : "Open"}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
              </Wrapper>
            );
          })}
        </motion.div>

        {/* Quick CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <a
            href="mailto:admissions@college.edu"
            className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:brightness-105 active:scale-95"
            style={{
              fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
              backgroundColor: "#5645d4",
            }}
          >
            <Mail className="h-4 w-4" />
            Email Admissions
          </a>
          <a
            href="tel:+918012345678"
            className="inline-flex items-center justify-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-medium transition-all duration-200 hover:bg-black/[0.02] active:scale-95"
            style={{
              fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
              color: "#1a1a1a",
              borderColor: "#c8c4be",
            }}
          >
            <Phone className="h-4 w-4" />
            Call Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
