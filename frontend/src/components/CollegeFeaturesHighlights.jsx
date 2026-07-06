import React from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Users,
  Award,
  Briefcase,
  Globe,
  FlaskConical,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Diverse Programs",
    description:
      "Choose from a wide range of undergraduate, postgraduate, and professional courses designed to match industry demands.",
    tint: "#e6e0f5",
  },
  {
    icon: Users,
    title: "Expert Faculty",
    description:
      "Learn from experienced professors and industry leaders who bring real-world insights into every lecture.",
    tint: "#d9f3e1",
  },
  {
    icon: Award,
    title: "Recognized Excellence",
    description:
      "Our degrees are accredited and recognized globally, opening doors to careers and further education worldwide.",
    tint: "#fde0ec",
  },
  {
    icon: Briefcase,
    title: "Career Support",
    description:
      "Access internships, placement drives, resume workshops, and mentorship programs to kickstart your career.",
    tint: "#ffe8d4",
  },
  {
    icon: Globe,
    title: "Global Exposure",
    description:
      "Student exchange programs, international collaborations, and multicultural campus life prepare you for a global future.",
    tint: "#dcecfa",
  },
  {
    icon: FlaskConical,
    title: "Research & Innovation",
    description:
      "State-of-the-art labs and research centers empower students to innovate, publish, and solve real-world problems.",
    tint: "#fef7d6",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export default function CollegeFeaturesHighlights() {
  return (
    <section
      id="features"
      className="w-full"
      style={{
        backgroundColor: "#ffffff",
        paddingTop: "96px",
        paddingBottom: "96px",
      }}
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span
            className="inline-block uppercase tracking-widest"
            style={{
              fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
              fontSize: "11px",
              fontWeight: 600,
              lineHeight: 1.4,
              letterSpacing: "1px",
              color: "#787671",
              marginBottom: "12px",
            }}
          >
            Why Choose Us
          </span>
          <h2
            style={{
              fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
              fontSize: "36px",
              fontWeight: 600,
              lineHeight: 1.2,
              letterSpacing: "-0.5px",
              color: "#1a1a1a",
            }}
          >
            Key Highlights
          </h2>
          <p
            className="mt-3 max-w-xl"
            style={{
              fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
              fontSize: "18px",
              fontWeight: 400,
              lineHeight: 1.5,
              color: "#5d5b54",
            }}
          >
            Everything you need to build a successful academic journey — all in
            one place.
          </p>
        </motion.div>

        {/* Bento-style feature grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{
                  y: -4,
                  transition: { type: "spring", stiffness: 300 },
                }}
                className="group flex flex-col"
                style={{
                  backgroundColor: feature.tint,
                  borderRadius: "12px",
                  padding: "32px",
                  border: "1px solid transparent",
                  transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#e5e3df";
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(0,0,0,0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "transparent";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  className="mb-5 inline-flex h-11 w-11 items-center justify-center"
                  style={{
                    backgroundColor: "#ffffff",
                    borderRadius: "10px",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                  }}
                >
                  <Icon
                    size={22}
                    strokeWidth={1.8}
                    style={{ color: "#5645d4" }}
                  />
                </div>
                <h3
                  style={{
                    fontFamily:
                      "'Notion Sans', Inter, Roboto, Arial, sans-serif",
                    fontSize: "18px",
                    fontWeight: 600,
                    lineHeight: 1.4,
                    color: "#1a1a1a",
                    marginBottom: "8px",
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  style={{
                    fontFamily:
                      "'Notion Sans', Inter, Roboto, Arial, sans-serif",
                    fontSize: "14px",
                    fontWeight: 400,
                    lineHeight: 1.5,
                    color: "#5d5b54",
                  }}
                >
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
