import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";

const announcements = [
  { title: "Mid-Semester Examination Schedule Released", date: "Dec 10, 2024", type: "exam", color: "bg-orange-50 border-orange-200 text-orange-700" },
  { title: "Annual Cultural Fest — Registrations Open", date: "Dec 8, 2024", type: "event", color: "bg-purple-50 border-purple-200 text-purple-700" },
  { title: "Fee Payment Last Date: December 20, 2024", date: "Dec 5, 2024", type: "fee", color: "bg-red-50 border-red-200 text-red-700" },
  { title: "Library Timing Extended to 8 PM", date: "Dec 3, 2024", type: "info", color: "bg-blue-50 border-blue-200 text-blue-700" },
];

const quickLinks = [
  { icon: "CreditCard", label: "Pay Fees", path: "/dashboard/fees", color: "bg-green-50 text-green-700" },
  { icon: "BookOpen", label: "My Courses", path: "/dashboard/courses", color: "bg-blue-50 text-blue-700" },
  { icon: "CalendarCheck", label: "Attendance", path: "/dashboard/attendance", color: "bg-orange-50 text-orange-700" },
  { icon: "UserCircle", label: "My Profile", path: "/dashboard/profile", color: "bg-purple-50 text-purple-700" },
];

export default function DashboardHome() {
  const [student, setStudent] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const data = localStorage.getItem("obc_student");
    if (!data) { navigate("/login"); return; }
    setStudent(JSON.parse(data));
  }, [navigate]);

  if (!student) return null;

  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <DashboardLayout>
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-700 to-blue-600 rounded-2xl p-6 text-white mb-6"
      >
        <p className="text-blue-200 text-sm mb-1">{greeting},</p>
        <h2 className="text-2xl font-bold mb-1">{student.name} 👋</h2>
        <p className="text-blue-200 text-sm">{student.course} · {student.semester} · Roll: {student.roll}</p>
        <div className="flex flex-wrap gap-3 mt-4">
          <span className="bg-blue-600 bg-opacity-60 text-white text-xs px-3 py-1 rounded-full">
            Session: 2024–25
          </span>
          <span className="bg-blue-600 bg-opacity-60 text-white text-xs px-3 py-1 rounded-full">
            {student.branch}
          </span>
          <span className="bg-green-500 text-white text-xs px-3 py-1 rounded-full">
            Active Student
          </span>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { icon: "Percent", label: "Attendance", value: "82%", sub: "This Semester", color: "text-green-600", bg: "bg-green-50" },
          { icon: "CreditCard", label: "Fees Due", value: "₹12,500", sub: "Due Dec 20", color: "text-red-600", bg: "bg-red-50" },
          { icon: "BookOpen", label: "Subjects", value: "6", sub: "Enrolled", color: "text-blue-600", bg: "bg-blue-50" },
          { icon: "Trophy", label: "CGPA", value: "7.8", sub: "Current", color: "text-purple-600", bg: "bg-purple-50" },
        ].map((stat, i) => {
          const Icon = Icons?.[stat.icon] || Icons.HelpCircle;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-xl border border-gray-200 p-5"
            >
              <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs font-medium text-gray-700 mt-0.5">{stat.label}</p>
              <p className="text-xs text-gray-400 mt-0.5">{stat.sub}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Links */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Quick Access</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickLinks.map((link, i) => {
            const Icon = Icons?.[link.icon] || Icons.HelpCircle;
            return (
              <Link
                key={i}
                to={link.path}
                className={`${link.color} rounded-xl p-4 flex flex-col items-center gap-2 hover:shadow-sm transition-shadow border border-transparent hover:border-gray-100`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-sm font-medium">{link.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Announcements + Upcoming */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Announcements */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Announcements</h3>
            <Icons.Bell className="w-4 h-4 text-gray-400" />
          </div>
          <div className="space-y-3">
            {announcements.map((a, i) => (
              <div key={i} className={`${a.color} border rounded-lg p-3`}>
                <p className="text-sm font-medium">{a.title}</p>
                <p className="text-xs opacity-70 mt-1">{a.date}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Schedule */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Today's Schedule</h3>
            <Icons.Clock className="w-4 h-4 text-gray-400" />
          </div>
          <div className="space-y-3">
            {[
              { time: "9:00 AM", subject: "Business Communication", room: "Room 101", faculty: "Dr. A. Sharma" },
              { time: "11:00 AM", subject: "Financial Accounting", room: "Room 203", faculty: "Prof. M. Verma" },
              { time: "1:00 PM", subject: "Lunch Break", room: "Canteen", faculty: "" },
              { time: "2:00 PM", subject: "Marketing Management", room: "Room 105", faculty: "Dr. R. Singh" },
              { time: "4:00 PM", subject: "Business Statistics", room: "Room 302", faculty: "Prof. K. Jha" },
            ].map((s, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-xs font-medium text-gray-500 w-20 shrink-0 pt-0.5">{s.time}</span>
                <div className="flex-1 border-l-2 border-blue-200 pl-3">
                  <p className="text-sm font-medium text-gray-800">{s.subject}</p>
                  <p className="text-xs text-gray-500">{s.room}{s.faculty ? ` · ${s.faculty}` : ""}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
