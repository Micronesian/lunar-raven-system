import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Check, X, Minus, Calendar as CalendarIcon } from "lucide-react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const STATUS_META = {
  present: { label: "Present", color: "#1aae39", bg: "#d9f3e1", icon: Check },
  absent: { label: "Absent", color: "#e03131", bg: "#fde0ec", icon: X },
  leave: { label: "Leave", color: "#dd5b00", bg: "#ffe8d4", icon: Minus },
  none: { label: "Not marked", color: "#bbb8b1", bg: "#f0eeec", icon: null },
};

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

function formatDateKey(year, month, day) {
  const m = String(month + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

export default function AttendanceCalendarSection({
  subjects = [],
  attendanceHistory = [],
  onMarkAttendance,
}) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedSubject, setSelectedSubject] = useState(subjects?.[0]?.id ?? "all");
  const [hoveredDay, setHoveredDay] = useState(null);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const subjectMap = useMemo(() => {
    const map = {};
    (subjects ?? []).forEach((s) => {
      map[s.id] = s;
    });
    return map;
  }, [subjects]);

  const historyMap = useMemo(() => {
    const map = {};
    (attendanceHistory ?? []).forEach((rec) => {
      const key = rec?.date;
      if (!key) return;
      if (!map[key]) map[key] = {};
      if (rec?.subjectId) {
        map[key][rec.subjectId] = rec.status;
      }
    });
    return map;
  }, [attendanceHistory]);

  const calendarDays = useMemo(() => {
    const days = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let d = 1; d <= daysInMonth; d++) days.push(d);
    return days;
  }, [firstDay, daysInMonth]);

  const subjectList = useMemo(() => {
    const list = subjects ?? [];
    if (list.length > 1) {
      return [{ id: "all", name: "All Subjects" }, ...list];
    }
    return list;
  }, [subjects]);

  function prevMonth() {
    setViewDate(new Date(year, month - 1, 1));
  }

  function nextMonth() {
    setViewDate(new Date(year, month + 1, 1));
  }

  function statusForDay(day) {
    const key = formatDateKey(year, month, day);
    const dayMap = historyMap[key] || {};
    if (selectedSubject === "all") {
      const ids = subjects?.map((s) => s.id) ?? [];
      if (ids.length === 0) return "none";
      const statuses = ids.map((id) => dayMap[id]).filter(Boolean);
      if (statuses.length === 0) return "none";
      if (statuses.every((s) => s === "present")) return "present";
      if (statuses.every((s) => s === "absent")) return "absent";
      if (statuses.every((s) => s === "leave")) return "leave";
      return "mixed";
    }
    return dayMap[selectedSubject] || "none";
  }

  function isToday(day) {
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  }

  function canMark(day) {
    const check = new Date(year, month, day);
    return check <= today;
  }

  function handleMark(day, status) {
    if (!canMark(day)) return;
    const date = formatDateKey(year, month, day);
    if (onMarkAttendance) {
      onMarkAttendance({
        date,
        subjectId: selectedSubject === "all" ? undefined : selectedSubject,
        status,
      });
    }
  }

  const monthLabel = viewDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const presentCount = useMemo(() => {
    if (selectedSubject === "all") {
      return (attendanceHistory ?? []).filter((r) => r?.status === "present").length;
    }
    return (attendanceHistory ?? []).filter(
      (r) => r?.subjectId === selectedSubject && r?.status === "present"
    ).length;
  }, [attendanceHistory, selectedSubject]);

  const absentCount = useMemo(() => {
    if (selectedSubject === "all") {
      return (attendanceHistory ?? []).filter((r) => r?.status === "absent").length;
    }
    return (attendanceHistory ?? []).filter(
      (r) => r?.subjectId === selectedSubject && r?.status === "absent"
    ).length;
  }, [attendanceHistory, selectedSubject]);

  const leaveCount = useMemo(() => {
    if (selectedSubject === "all") {
      return (attendanceHistory ?? []).filter((r) => r?.status === "leave").length;
    }
    return (attendanceHistory ?? []).filter(
      (r) => r?.subjectId === selectedSubject && r?.status === "leave"
    ).length;
  }, [attendanceHistory, selectedSubject]);

  const totalMarked = presentCount + absentCount + leaveCount;
  const attendanceRate = totalMarked > 0 ? Math.round((presentCount / totalMarked) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full"
      style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2
            className="text-[28px] font-semibold leading-[1.25] tracking-[-0.5px]"
            style={{ color: "#1a1a1a", fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
          >
            Attendance
          </h2>
          <p
            className="text-[16px] font-normal leading-[1.55] mt-1"
            style={{ color: "#5d5b54", fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
          >
            Track and manage your daily attendance records.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="text-[14px] font-medium leading-[1.50] px-3 py-2 rounded-[8px] border cursor-pointer outline-none focus:ring-2"
            style={{
              borderColor: "#e5e3df",
              backgroundColor: "#ffffff",
              color: "#1a1a1a",
              fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            }}
          >
            {subjectList.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <StatCard label="Attendance Rate" value={`${attendanceRate}%`} color="#5645d4" />
        <StatCard label="Present" value={String(presentCount)} color="#1aae39" />
        <StatCard label="Absent" value={String(absentCount)} color="#e03131" />
        <StatCard label="Leave" value={String(leaveCount)} color="#dd5b00" />
      </div>

      {/* Calendar Card */}
      <div
        className="rounded-[12px] border p-5 sm:p-6"
        style={{
          backgroundColor: "#ffffff",
          borderColor: "#e5e3df",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        }}
      >
        {/* Calendar Toolbar */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <CalendarIcon size={18} style={{ color: "#5645d4" }} />
            <span
              className="text-[18px] font-semibold leading-[1.40]"
              style={{ color: "#1a1a1a", fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
            >
              {monthLabel}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <IconButton onClick={prevMonth} aria-label="Previous month">
              <ChevronLeft size={18} />
            </IconButton>
            <IconButton onClick={nextMonth} aria-label="Next month">
              <ChevronRight size={18} />
            </IconButton>
          </div>
        </div>

        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {DAYS.map((d) => (
            <div
              key={d}
              className="text-center text-[12px] font-semibold leading-[1.40] tracking-[1px] uppercase py-2"
              style={{ color: "#787671", fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
            >
              {d}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className="aspect-square" />;
            }
            const status = statusForDay(day);
            const meta = STATUS_META[status] || STATUS_META.none;
            const todayFlag = isToday(day);
            const markable = canMark(day);
            const hovered = hoveredDay === day;

            return (
              <motion.div
                key={day}
                className="relative aspect-square rounded-[8px] flex flex-col items-center justify-center cursor-pointer select-none"
                style={{
                  backgroundColor: todayFlag ? "#e6e0f5" : meta.bg,
                  border: todayFlag ? "2px solid #5645d4" : hovered && markable ? "1px solid #c8c4be" : "1px solid transparent",
                }}
                whileHover={markable ? { scale: 1.05, y: -2 } : {}}
                transition={{ type: "spring", stiffness: 300 }}
                onMouseEnter={() => setHoveredDay(day)}
                onMouseLeave={() => setHoveredDay(null)}
              >
                <span
                  className="text-[14px] font-medium leading-[1.50]"
                  style={{
                    color: todayFlag ? "#5645d4" : meta.color,
                    fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
                  }}
                >
                  {day}
                </span>
                {meta.icon && (
                  <meta.icon
                    size={14}
                    style={{ color: meta.color, marginTop: 2 }}
                    strokeWidth={2.5}
                  />
                )}

                {/* Quick-mark popover on hover */}
                <AnimatePresence>
                  {hovered && markable && onMarkAttendance && (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute z-10 bottom-full mb-2 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-[8px] border px-2 py-1.5"
                      style={{
                        backgroundColor: "#ffffff",
                        borderColor: "#e5e3df",
                        boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <QuickMarkButton
                        color="#1aae39"
                        bg="#d9f3e1"
                        onClick={() => handleMark(day, "present")}
                        label="Present"
                      />
                      <QuickMarkButton
                        color="#e03131"
                        bg="#fde0ec"
                        onClick={() => handleMark(day, "absent")}
                        label="Absent"
                      />
                      <QuickMarkButton
                        color="#dd5b00"
                        bg="#ffe8d4"
                        onClick={() => handleMark(day, "leave")}
                        label="Leave"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 mt-5 pt-4" style={{ borderTop: "1px solid #e5e3df" }}>
          {Object.entries(STATUS_META).map(([key, meta]) => {
            if (key === "none") return null;
            return (
              <div key={key} className="flex items-center gap-1.5">
                <span
                  className="inline-block rounded-full"
                  style={{
                    width: 10,
                    height: 10,
                    backgroundColor: meta.color,
                  }}
                />
                <span
                  className="text-[12px] font-medium leading-[1.40]"
                  style={{ color: "#5d5b54", fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
                >
                  {meta.label}
                </span>
              </div>
            );
          })}
          <div className="flex items-center gap-1.5">
            <span
              className="inline-block rounded-full"
              style={{
                width: 10,
                height: 10,
                backgroundColor: "#e6e0f5",
                border: "2px solid #5645d4",
              }}
            />
            <span
              className="text-[12px] font-medium leading-[1.40]"
              style={{ color: "#5d5b54", fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
            >
              Today
            </span>
          </div>
        </div>
      </div>

      {/* Recent History */}
      <div className="mt-6">
        <h3
          className="text-[18px] font-semibold leading-[1.40] mb-3"
          style={{ color: "#1a1a1a", fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
        >
          Recent Records
        </h3>
        <div className="space-y-2">
          {(attendanceHistory ?? []).length === 0 && (
            <div
              className="rounded-[12px] border p-5 text-center"
              style={{
                backgroundColor: "#fafaf9",
                borderColor: "#e5e3df",
              }}
            >
              <p
                className="text-[14px] font-normal leading-[1.50]"
                style={{ color: "#787671", fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
              >
                No attendance records yet. Mark your first day from the calendar above.
              </p>
            </div>
          )}
          {(attendanceHistory ?? []).slice(0, 10).map((rec, i) => {
            const sMeta = STATUS_META[rec?.status] || STATUS_META.none;
            const subj = subjectMap[rec?.subjectId];
            const Icon = sMeta.icon;
            return (
              <motion.div
                key={`${rec?.date}-${rec?.subjectId}-${i}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: i * 0.03 }}
                className="flex items-center justify-between rounded-[8px] border px-4 py-3"
                style={{
                  backgroundColor: "#ffffff",
                  borderColor: "#e5e3df",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                }}
              >
                <div className="flex items-center gap-3">
                  {Icon && (
                    <span
                      className="inline-flex items-center justify-center rounded-full"
                      style={{
                        width: 28,
                        height: 28,
                        backgroundColor: sMeta.bg,
                        color: sMeta.color,
                      }}
                    >
                      <Icon size={14} strokeWidth={2.5} />
                    </span>
                  )}
                  <div>
                    <p
                      className="text-[14px] font-medium leading-[1.50]"
                      style={{ color: "#1a1a1a", fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
                    >
                      {rec?.date}
                    </p>
                    {subj && (
                      <p
                        className="text-[12px] font-normal leading-[1.40]"
                        style={{ color: "#787671", fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
                      >
                        {subj.name}
                      </p>
                    )}
                  </div>
                </div>
                <span
                  className="text-[12px] font-semibold leading-[1.40] tracking-[1px] uppercase px-2 py-1 rounded-[6px]"
                  style={{
                    backgroundColor: sMeta.bg,
                    color: sMeta.color,
                    fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
                  }}
                >
                  {sMeta.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

function StatCard({ label, value, color }) {
  return (
    <motion.div
      whileHover={{ y: -2, boxShadow: "0 8px 24px rgba(0,0,0,0.2)" }}
      transition={{ type: "spring", stiffness: 300 }}
      className="rounded-[12px] border p-4"
      style={{
        backgroundColor: "#ffffff",
        borderColor: "#e5e3df",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      }}
    >
      <p
        className="text-[12px] font-semibold leading-[1.40] tracking-[1px] uppercase mb-1"
        style={{ color: "#787671", fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
      >
        {label}
      </p>
      <p
        className="text-[28px] font-semibold leading-[1.25]"
        style={{ color, fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
      >
        {value}
      </p>
    </motion.div>
  );
}

function IconButton({ children, onClick, "aria-label": ariaLabel }) {
  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel}
      className="inline-flex items-center justify-center rounded-[8px] p-2 transition-colors duration-200"
      style={{
        backgroundColor: "#f6f5f4",
        color: "#37352f",
        border: "1px solid #e5e3df",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "#ede9e4";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "#f6f5f4";
      }}
    >
      {children}
    </button>
  );
}

function QuickMarkButton({ color, bg, onClick, label }) {
  return (
    <button
      onClick={onClick}
      title={label}
      className="inline-flex items-center justify-center rounded-[6px] p-1.5 transition-colors duration-200"
      style={{
        backgroundColor: bg,
        color,
        border: "1px solid transparent",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.filter = "brightness(0.95)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.filter = "brightness(1)";
      }}
    >
      <span className="text-[11px] font-semibold leading-[1.40] tracking-[1px] uppercase" style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}>
        {label}
      </span>
    </button>
  );
}
