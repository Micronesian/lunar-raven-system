import React from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  TrendingUp,
  CalendarDays,
  GraduationCap,
  Clock,
  Award,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  DashboardOverviewStats                                              */
/*  Notion-inspired bento tiles for the student portal.                */
/* ------------------------------------------------------------------ */

const cardTints = [
  "#f9e79f", // yellow-bold
  "#d9f3e1", // mint
  "#e6e0f5", // lavender
  "#dcecfa", // sky
  "#fde0ec", // rose
  "#ffe8d4", // peach
];

const iconMap = {
  courses: BookOpen,
  attendance: TrendingUp,
  events: CalendarDays,
  gpa: GraduationCap,
  hours: Clock,
  rank: Award,
};

function StatTile({ label, value, sub, tint, iconKey, delay = 0 }) {
  const Icon = iconMap[iconKey] || BookOpen;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -2, boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}
      className="relative flex flex-col justify-between rounded-[12px] p-5 border border-[#e5e3df] bg-white cursor-default"
      style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
    >
      {/* top-left icon pill */}
      <div
        className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-[8px]"
        style={{ backgroundColor: tint }}
      >
        <Icon size={18} color="#37352f" strokeWidth={2} />
      </div>

      {/* value */}
      <div className="text-[28px] font-semibold leading-[1.25] tracking-[-0.5px] text-[#1a1a1a]">
        {value ?? "—"}
      </div>

      {/* label */}
      <div className="mt-1 text-[13px] font-semibold leading-[1.4] text-[#1a1a1a]">
        {label}
      </div>

      {/* optional sub-line */}
      {sub && (
        <div className="mt-1 text-[12px] font-medium leading-[1.4] text-[#bbb8b1]">
          {sub}
        </div>
      )}
    </motion.div>
  );
}

export default function DashboardOverviewStats({ studentInfo, stats }) {
  const name = studentInfo?.name ?? studentInfo?.fullName ?? "Student";
  const greeting = `Welcome back, ${name}`;

  /* Derive / normalise stats so the component is resilient to varying API shapes */
  const raw = stats ?? {};

  const tiles = [
    {
      label: "Enrolled Courses",
      value: raw.courses ?? raw.enrolledCourses ?? 0,
      sub: raw.coursesSub ?? "this semester",
      iconKey: "courses",
    },
    {
      label: "Attendance Rate",
      value:
        raw.attendance != null
          ? `${raw.attendance}%`
          : raw.attendanceRate != null
          ? `${raw.attendanceRate}%`
          : "—",
      sub: raw.attendanceSub ?? "overall",
      iconKey: "attendance",
    },
    {
      label: "Upcoming Events",
      value: raw.events ?? raw.upcomingEvents ?? 0,
      sub: raw.eventsSub ?? "next 7 days",
      iconKey: "events",
    },
    {
      label: "Current GPA",
      value: raw.gpa ?? raw.cgpa ?? "—",
      sub: raw.gpaSub ?? "cumulative",
      iconKey: "gpa",
    },
    {
      label: "Credit Hours",
      value: raw.hours ?? raw.creditHours ?? 0,
      sub: raw.hoursSub ?? "registered",
      iconKey: "hours",
    },
    {
      label: "Class Rank",
      value: raw.rank ?? raw.classRank ?? "—",
      sub: raw.rankSub ?? "out of 120",
      iconKey: "rank",
    },
  ];

  return (
    <section
      className="w-full"
      style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
    >
      {/* Header row */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mb-6"
      >
        <h2 className="text-[28px] font-semibold leading-[1.25] tracking-[-0.5px] text-[#1a1a1a]">
          {greeting}
        </h2>
        <p className="mt-1 text-[16px] font-normal leading-[1.55] text-[#5d5b54]">
          Here is a quick look at your academic overview.
        </p>
      </motion.div>

      {/* Bento grid — 3 columns on desktop, 2 on tablet, 1 on mobile */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((t, i) => (
          <StatTile
            key={t.label}
            label={t.label}
            value={t.value}
            sub={t.sub}
            tint={cardTints[i % cardTints.length]}
            iconKey={t.iconKey}
            delay={0.05 * i}
          />
        ))}
      </div>
    </section>
  );
}
