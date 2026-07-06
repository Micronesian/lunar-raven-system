import { useState } from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";

const subjects = [
  { code: "BBA501", name: "Business Communication", faculty: "Dr. Anjali Sharma", credits: 4, type: "Core", schedule: "Mon, Wed, Fri — 9:00 AM", room: "Room 101", attendance: 88 },
  { code: "BBA502", name: "Financial Accounting", faculty: "Prof. Manoj Verma", credits: 4, type: "Core", schedule: "Tue, Thu — 11:00 AM", room: "Room 203", attendance: 76 },
  { code: "BBA503", name: "Marketing Management", faculty: "Dr. Ravi Singh", credits: 4, type: "Core", schedule: "Mon, Wed — 2:00 PM", room: "Room 105", attendance: 92 },
  { code: "BBA504", name: "Business Statistics", faculty: "Prof. Kavita Jha", credits: 3, type: "Core", schedule: "Tue, Fri — 4:00 PM", room: "Room 302", attendance: 80 },
  { code: "BBA505", name: "Human Resource Management", faculty: "Dr. Sunil Prasad", credits: 3, type: "Elective", schedule: "Wed, Fri — 11:00 AM", room: "Room 204", attendance: 85 },
  { code: "BBA506", name: "Entrepreneurship Development", faculty: "Prof. Neha Kumari", credits: 2, type: "Elective", schedule: "Thu — 2:00 PM", room: "Room 401", attendance: 95 },
];

const timetable = [
  { day: "Monday", slots: ["Business Communication (9 AM)", "—", "Marketing Management (2 PM)", "—"] },
  { day: "Tuesday", slots: ["—", "Financial Accounting (11 AM)", "—", "Business Statistics (4 PM)"] },
  { day: "Wednesday", slots: ["Business Communication (9 AM)", "HRM (11 AM)", "Marketing Management (2 PM)", "—"] },
  { day: "Thursday", slots: ["—", "Financial Accounting (11 AM)", "Entrepreneurship (2 PM)", "—"] },
  { day: "Friday", slots: ["Business Communication (9 AM)", "HRM (11 AM)", "—", "Business Statistics (4 PM)"] },
];

export default function CoursesPage() {
  const [activeTab, setActiveTab] = useState("subjects");
  const [selected, setSelected] = useState(null);

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">My Courses</h2>
        <p className="text-gray-500 text-sm mt-1">BBA — 5th Semester · Academic Year 2024–25</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Subjects", value: "6", icon: "BookOpen", color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Total Credits", value: "20", icon: "Star", color: "text-purple-600", bg: "bg-purple-50" },
          { label: "Core Subjects", value: "4", icon: "Target", color: "text-green-600", bg: "bg-green-50" },
          { label: "Electives", value: "2", icon: "Lightbulb", color: "text-orange-600", bg: "bg-orange-50" },
        ].map((s, i) => {
          const Icon = Icons?.[s.icon] || Icons.HelpCircle;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-3"
            >
              <div className={`w-10 h-10 ${s.bg} rounded-lg flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">{s.value}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit mb-5">
        {["subjects", "timetable"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors capitalize
              ${activeTab === tab ? "bg-white text-blue-700 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
          >
            {tab === "subjects" ? "Enrolled Subjects" : "Timetable"}
          </button>
        ))}
      </div>

      {activeTab === "subjects" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {subjects.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="bg-white rounded-xl border border-gray-200 p-5 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setSelected(selected?.code === s.code ? null : s)}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{s.code}</span>
                  <h3 className="text-base font-semibold text-gray-900 mt-1">{s.name}</h3>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${s.type === "Core" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>
                  {s.type}
                </span>
              </div>

              <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                <Icons.User className="w-3.5 h-3.5" />
                <span>{s.faculty}</span>
              </div>

              {/* Attendance bar */}
              <div className="mb-3">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                  <span>Attendance</span>
                  <span className={s.attendance >= 75 ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>{s.attendance}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${s.attendance >= 75 ? "bg-green-500" : "bg-red-500"}`}
                    style={{ width: `${s.attendance}%` }}
                  />
                </div>
              </div>

              {selected?.code === s.code && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="border-t border-gray-100 pt-3 mt-1 space-y-2"
                >
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Icons.Clock className="w-3.5 h-3.5 text-gray-400" />
                    <span>{s.schedule}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Icons.MapPin className="w-3.5 h-3.5 text-gray-400" />
                    <span>{s.room}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Icons.Award className="w-3.5 h-3.5 text-gray-400" />
                    <span>{s.credits} Credits</span>
                  </div>
                </motion.div>
              )}

              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-gray-400">{s.credits} Credits</span>
                <span className="text-xs text-blue-600">{selected?.code === s.code ? "Hide details ↑" : "View details ↓"}</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {activeTab === "timetable" && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Weekly Timetable — Semester 5</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[600px]">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-5 py-3 text-gray-600 font-medium w-28">Day</th>
                  {["9–11 AM", "11 AM–1 PM", "2–4 PM", "4–6 PM"].map((slot) => (
                    <th key={slot} className="text-left px-4 py-3 text-gray-600 font-medium">{slot}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {timetable.map((row, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-5 py-4 font-medium text-gray-800">{row.day}</td>
                    {row.slots.map((slot, j) => (
                      <td key={j} className="px-4 py-4">
                        {slot === "—" ? (
                          <span className="text-gray-300">—</span>
                        ) : (
                          <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded font-medium">{slot}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
