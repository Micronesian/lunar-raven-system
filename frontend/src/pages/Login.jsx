import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StudentLoginForm from "../components/StudentLoginForm";
import campusImg from "../assets/university_college_campus_building.jpg";

const colors = {
  primary: "#5645d4",
  primaryPressed: "#4534b3",
  primaryDeep: "#3a2a99",
  onPrimary: "#ffffff",
  canvas: "#ffffff",
  surface: "#f6f5f4",
  hairline: "#e5e3df",
  ink: "#1a1a1a",
  charcoal: "#37352f",
  slate: "#5d5b54",
  stone: "#a4a097",
  muted: "#bbb8b1",
};

export default function Login() {
  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
    >
      <Header />

      {/* Main content area: split layout with photo on left, form on right */}
      <main className="flex flex-1">
        {/* Left: photo panel (hidden on small screens) */}
        <div className="relative hidden w-1/2 overflow-hidden lg:block">
          <img
            src={campusImg}
            alt="College campus building"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(10,21,48,0.75) 0%, rgba(58,42,153,0.55) 100%)",
            }}
          />
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
            className="relative z-10 flex h-full flex-col justify-end p-12"
          >
            <p
              className="mb-3 text-[11px] font-semibold uppercase leading-[1.40] tracking-[1px]"
              style={{ color: "rgba(255,255,255,0.65)" }}
            >
              EduPortal
            </p>
            <h1
              className="max-w-md text-[36px] font-semibold leading-[1.20] tracking-[-0.5px]"
              style={{ color: colors.onPrimary }}
            >
              Welcome back, student.
            </h1>
            <p
              className="mt-3 max-w-sm text-[16px] leading-[1.55]"
              style={{ color: "rgba(255,255,255,0.75)" }}
            >
              Sign in to view your courses, attendance, fees, and campus updates — all in one place.
            </p>
          </motion.div>
        </div>

        {/* Right: form panel */}
        <div
          className="flex flex-1 items-center justify-center px-6 py-16"
          style={{ backgroundColor: colors.surface }}
        >
          <div className="w-full max-w-md">
            {/* Mobile-only heading */}
            <div className="mb-8 lg:hidden">
              <p
                className="mb-2 text-[11px] font-semibold uppercase leading-[1.40] tracking-[1px]"
                style={{ color: colors.primaryDeep }}
              >
                EduPortal
              </p>
              <h1
                className="text-[28px] font-semibold leading-[1.25] tracking-[-0.5px]"
                style={{ color: colors.ink }}
              >
                Student Login
              </h1>
              <p
                className="mt-2 text-[16px] leading-[1.55]"
                style={{ color: colors.slate }}
              >
                Sign in to access your dashboard, courses, and attendance.
              </p>
            </div>

            <StudentLoginForm />

            {/* Help / support note */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="mt-6 text-center text-[13px] leading-[1.40]"
              style={{ color: colors.muted }}
            >
              First time here?{" "}
              <a
                href="mailto:admissions@college.edu"
                className="font-medium hover:underline"
                style={{ color: colors.primaryDeep }}
              >
                Contact admissions
              </a>{" "}
              to get your credentials.
            </motion.p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
