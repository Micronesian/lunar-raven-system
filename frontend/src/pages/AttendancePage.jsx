import { useState } from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";

const subjects = [
  { code: "BBA501", name: "Business Communication", total: 40, present: 35, absent: 4, leave: 1 },
  { code: "BBA502", name: "Financial Accounting", total: 38, present: 29, absent: 7, leave: 2 },
  { code: "BBA503", name: "Marketing Management", total: 42, present: 39, absent: 3, leave: 0 },
  { code: "BBA504", name: "Business Statistics", total: 36, present: 29, absent: 5, leave: 2 },
  { code: "BBA505", name: "Human Resource Management", total: 30, present: 26, absent: 3, leave: 1 },
  { code: "BBA506", name: "Entrepreneurship Development", total: 20, present: 19, absent: 1, leave: 0 },
];

// Generate a calendar month
function generateCalendar(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);
  return days;
}

// Fake attendance data for calendar
const attendanceMap = {
  1: "present", 2: "present", 3: "absent", 4: "present", 5: "present",
  6: "weekend", 7: "weekend", 8: "present", 9: "present", 10: "leave",
  11: "present", 12: "present", 13: "present", 14: "weekend", 15: "weekend",
  16: "present", 17: "absent", 18: "present", 19: "present", 20: "present",
  21: "weekend", 22: "weekend", 23: "present", 24: "present", 25: "present",
  26: "present", 27: "present", 28: "weekend", 29: "weekend", 30: "present",
};

const dayColors = {
  present: "bg-green-100 text-green-700 border border-green-200",
  absent: "bg-red-100 text-red-700 border border-red-200",
  leave: "bg-yellow-100 text-yellow-700 border border-yellow-200",
  weekend: "bg-gray-50 text-gray-400",
  future: "bg-white text-gray-300",
};

export default function AttendancePage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedSubject, setSelectedSubject] = useState(null);

  const calendarDays = generateCalendar(2024, 10); // November 2024
  const totalPresent = subjects.reduce((a, s) => a + s.present, 0);
  const totalClasses = subjects.reduce((a, s) => a + s.total, 0);
  const overallPct = Math.round((totalPresent / totalClasses) * 100);

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Attendance</h2>
        <p className="text-gray-500 text-sm mt-1">Subject-wise attendance for Semester 5 — 2024–25</p>
      </div>

      {/* Overall */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6 flex flex-col sm:flex-row items-center gap-6">
        {/* Circle */}
        <div className="relative w-28 h-28 shrink-0">
          <svg className="w-28 h-28 -rotate-90" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e5e7eb" strokeWidth="3" />
            <circle
              cx="18" cy="18" r="15.9" fill="none"
              stroke={overallPct >= 75 ? "#22c55e" : "#ef4444"}
              strokeWidth="3"
              strokeDasharray={`${overallPct} ${100 - overallPct}`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-2xl font-bold ${overallPct >= 75 ? "text-green-600" : "text-red-600"}`}>{overallPct}%</span>
            <span className="text-xs text-gray-500">Overall</span>
          </div>
        </div>
        <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          {[
            { label: "Total Classes", value: totalClasses, color: "text-gray-900" },
            { label: "Present", value: subjects.reduce((a, s) => a + s.present, 0), color: "text-green-600" },
            { label: "Absent", value: subjects.reduce((a, s) => a + s.absent, 0), color: "text-red-600" },
            { label: "Leave", value: subjects.reduce((a, s) => a + s.leave, 0), color: "text-yellow-600" },
          ].map((s, i) => (
            <div key={i}>
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
        {overallPct < 75 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700 max-w-xs">
            <p className="font-semibold">Low Attendance Warning</p>
            <p className="text-xs mt-1">Your attendance is below 75%. Please attend classes regularly to be eligible for exams.</p>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit mb-5">
        {["overview", "calendar"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors capitalize
              ${activeTab === tab ? "bg-white text-blue-700 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
          >
            {tab === "overview" ? "Subject-wise" : "Calendar View"}
          </button>
        ))}
      </div>

      {activeTab === "overview" && (
        <div className="space-y-3">
          {subjects.map((s, i) => {
            const pct = Math.round((s.present / s.total) * 100);
            const isLow = pct < 75;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="bg-white rounded-xl border border-gray-200 p-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{s.code}</span>
                      {isLow && (
                        <span className="text-xs font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded flex items-center gap-1">
                          <Icons.AlertTriangle className="w-3 h-3" /> Low
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-semibold text-gray-900 mt-1">{s.name}</h3>
                  </div>
                  <div className="flex items-center gap-4 text-center text-xs">
                    <div>
                      <p className="font-bold text-green-600">{s.present}</p>
                      <p className="text-gray-500">Present</p>
                    </div>
                    <div>
                      <p className="font-bold text-red-500">{s.absent}</p>
                      <p className="text-gray-500">Absent</p>
                    </div>
                    <div>
                      <p className="font-bold text-yellow-500">{s.leave}</p>
                      <p className="text-gray-500">Leave</p>
                    </div>
                    <div>
                      <p className="font-bold text-gray-700">{s.total}</p>
                      <p className="text-gray-500">Total</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${pct >= 75 ? "bg-green-500" : "bg-red-500"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className={`text-sm font-bold w-12 text-right ${pct >= 75 ? "text-green-600" : "text-red-600"}`}>{pct}%</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {activeTab === "calendar" && (
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-gray-900">November 2024</h3>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-100 border border-green-200 inline-block" /> Present</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-100 border border-red-200 inline-block" /> Absent</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-yellow-100 border border-yellow-200 inline-block" /> Leave</span>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1 mb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="text-center text-xs font-semibold text-gray-500 py-1">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day, i) => {
              if (!day) return <div key={i} />;
              const status = attendanceMap[day] || (day > 30 ? "future" : "weekend");
              return (
                <div
                  key={i}
                  className={`aspect-square flex items-center justify-center rounded-lg text-sm font-medium ${dayColors[status] || "bg-white text-gray-400"}`}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
