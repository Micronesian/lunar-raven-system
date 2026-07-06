import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Users, Award } from "lucide-react";
import campusImg from "../assets/university_college_campus_building.jpg";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HeroCollegeShowcase() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: "#0a1530" }}
    >
      {/* Decorative dot pattern — inspired by Notion hero band */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute left-[8%] top-[12%] h-3 w-3 rounded-full bg-[#dd5b00]" />
        <div className="absolute left-[18%] top-[22%] h-2.5 w-2.5 rounded-full bg-[#ff64c8]" />
        <div className="absolute left-[5%] top-[40%] h-2 w-2 rounded-full bg-[#2a9d99]" />
        <div className="absolute right-[12%] top-[15%] h-3 w-3 rounded-full bg-[#f5d75e]" />
        <div className="absolute right-[8%] top-[35%] h-2.5 w-2.5 rounded-full bg-[#7b3ff2]" />
        <div className="absolute right-[20%] top-[50%] h-2 w-2 rounded-full bg-[#1aae39]" />
        <div className="absolute left-[15%] bottom-[20%] h-2.5 w-2.5 rounded-full bg-[#f5d75e]" />
        <div className="absolute right-[15%] bottom-[18%] h-3 w-3 rounded-full bg-[#ff64c8]" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 py-20 md:flex-row md:items-center md:justify-between md:py-28 lg:px-8">
        {/* Left: Copy */}
        <motion.div
          className="flex max-w-xl flex-col items-start text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            variants={itemVariants}
            className="mb-4 inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest"
            style={{
              fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
              backgroundColor: "#1a2a52",
              color: "#bbb8b1",
            }}
          >
            Welcome to Bright Future College
          </motion.span>

          <motion.h1
            variants={itemVariants}
            className="mb-5 leading-[1.05] tracking-tight"
            style={{
              fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
              fontSize: "clamp(40px, 5.5vw, 72px)",
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: "-1.5px",
            }}
          >
            Shape Your Future{" "}
            <span style={{ color: "#7b3ff2" }}>Today</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mb-8 max-w-md leading-relaxed"
            style={{
              fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
              fontSize: "18px",
              fontWeight: 400,
              lineHeight: 1.55,
              color: "#a4a097",
            }}
          >
            World-class faculty, modern campuses, and a vibrant student community
            waiting for you. Discover courses that prepare you for tomorrow.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-3"
          >
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:brightness-110 active:scale-95"
              style={{
                fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
                backgroundColor: "#5645d4",
              }}
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/courses"
              className="inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-medium transition-all duration-200 hover:bg-white/5 active:scale-95"
              style={{
                fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
                borderColor: "rgba(255,255,255,0.2)",
                color: "#ffffff",
              }}
            >
              Explore Courses
            </Link>
          </motion.div>

          {/* Quick stats row */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center gap-6"
          >
            {[
              { icon: BookOpen, label: "120+ Courses" },
              { icon: Users, label: "8,500+ Students" },
              { icon: Award, label: "98% Placement" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4" style={{ color: "#7b3ff2" }} />
                <span
                  className="text-sm font-medium"
                  style={{
                    fontFamily:
                      "'Notion Sans', Inter, Roboto, Arial, sans-serif",
                    color: "#bbb8b1",
                  }}
                >
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Campus image card */}
        <motion.div
          className="relative w-full max-w-lg md:max-w-md lg:max-w-lg"
          variants={imageVariants}
          initial="hidden"
          animate="visible"
        >
          <div
            className="overflow-hidden rounded-2xl border shadow-lg"
            style={{
              borderColor: "rgba(255,255,255,0.08)",
              boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
            }}
          >
            <img
              src={campusImg}
              alt="Bright Future College campus"
              className="h-64 w-full object-cover sm:h-72 md:h-80"
              loading="eager"
            />
            {/* Subtle gradient overlay at bottom for text legibility */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0a1530]/80 to-transparent" />
          </div>

          {/* Floating mini-card */}
          <motion.div
            className="absolute -bottom-5 -left-5 rounded-xl border bg-white px-4 py-3 shadow-md"
            style={{
              borderColor: "#e5e3df",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.45 }}
          >
            <div
              className="text-xs font-semibold uppercase tracking-wider"
              style={{
                fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
                color: "#5d5b54",
              }}
            >
              Admissions Open
            </div>
            <div
              className="mt-0.5 text-sm font-medium"
              style={{
                fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
                color: "#1a1a1a",
              }}
            >
              Apply before March 31
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
