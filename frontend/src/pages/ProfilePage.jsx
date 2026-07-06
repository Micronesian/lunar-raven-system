import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";

export default function ProfilePage() {
  const [student, setStudent] = useState(null);
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    phone: "9876543210",
    email: "rahul.kumar@obcpatna.edu.in",
    address: "12, Boring Road, Patna, Bihar — 800001",
    guardian: "Mr. Suresh Kumar",
    guardianPhone: "9876500001",
    bloodGroup: "O+",
  });

  useEffect(() => {
    const data = localStorage.getItem("obc_student");
    if (data) setStudent(JSON.parse(data));
  }, []);

  const handleSave = () => {
    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 3000);
  };

  if (!student) return null;

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">My Profile</h2>
        <p className="text-gray-500 text-sm mt-1">Your personal and academic information.</p>
      </div>

      {saved && (
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
          <Icons.CheckCircle className="w-4 h-4 text-green-600" />
          <p className="text-sm text-green-700 font-medium">Profile updated successfully.</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Avatar + Academic Card */}
        <div className="space-y-4">
          {/* Avatar */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 text-center">
            <div className="w-24 h-24 bg-blue-700 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
              {student.name?.charAt(0)}
            </div>
            <h3 className="text-lg font-bold text-gray-900">{student.name}</h3>
            <p className="text-sm text-gray-500 mt-1">{student.roll}</p>
            <span className="inline-block mt-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
              Active Student
            </span>
            <div className="mt-4 pt-4 border-t border-gray-100 text-left space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Icons.BookOpen className="w-4 h-4 text-blue-500" />
                <span>{student.course}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Icons.Layers className="w-4 h-4 text-blue-500" />
                <span>{student.semester}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Icons.Calendar className="w-4 h-4 text-blue-500" />
                <span>Session: 2024–25</span>
              </div>
            </div>
          </div>

          {/* ID Card Preview */}
          <div className="bg-blue-900 rounded-xl p-5 text-white">
            <div className="flex items-center gap-2 mb-3">
              <Icons.GraduationCap className="w-5 h-5" />
              <span className="text-xs font-semibold tracking-wide uppercase">Student ID Card</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-lg font-bold shrink-0">
                {student.name?.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-sm">{student.name}</p>
                <p className="text-blue-300 text-xs">{student.roll}</p>
                <p className="text-blue-300 text-xs">{student.course} · {student.semester}</p>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-blue-800">
              <p className="text-blue-300 text-xs">Oxford Business College Patna</p>
              <p className="text-blue-300 text-xs">Valid: 2024–25</p>
            </div>
          </div>
        </div>

        {/* Right: Details */}
        <div className="lg:col-span-2 space-y-4">
          {/* Academic Info */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Icons.GraduationCap className="w-4 h-4 text-blue-600" />
              Academic Information
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "Enrollment Number", value: student.roll },
                { label: "Program", value: student.course },
                { label: "Branch / Specialization", value: student.branch },
                { label: "Current Semester", value: student.semester },
                { label: "Academic Year", value: "2024–25" },
                { label: "Admission Year", value: "2022" },
                { label: "CGPA", value: "7.8 / 10" },
                { label: "Status", value: "Regular Student" },
              ].map((item, i) => (
                <div key={i} className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500 mb-0.5">{item.label}</p>
                  <p className="text-sm font-semibold text-gray-800">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Personal Info */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                <Icons.User className="w-4 h-4 text-blue-600" />
                Personal Information
              </h4>
              <button
                onClick={() => setEditing(!editing)}
                className={`text-sm font-medium flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors
                  ${editing ? "bg-gray-100 text-gray-600" : "bg-blue-50 text-blue-700 hover:bg-blue-100"}`}
              >
                <Icons.Pencil className="w-3.5 h-3.5" />
                {editing ? "Cancel" : "Edit"}
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "Phone Number", key: "phone", icon: "Phone" },
                { label: "Email Address", key: "email", icon: "Mail" },
                { label: "Blood Group", key: "bloodGroup", icon: "Heart" },
                { label: "Guardian Name", key: "guardian", icon: "Users" },
                { label: "Guardian Phone", key: "guardianPhone", icon: "Phone" },
              ].map((field, i) => {
                const Icon = Icons?.[field.icon] || Icons.HelpCircle;
                return (
                  <div key={i} className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                      <Icon className="w-3 h-3" /> {field.label}
                    </p>
                    {editing ? (
                      <input
                        type="text"
                        value={form[field.key]}
                        onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                        className="w-full text-sm text-gray-800 bg-white border border-gray-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-400"
                      />
                    ) : (
                      <p className="text-sm font-semibold text-gray-800">{form[field.key]}</p>
                    )}
                  </div>
                );
              })}
              <div className="sm:col-span-2 bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                  <Icons.MapPin className="w-3 h-3" /> Home Address
                </p>
                {editing ? (
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full text-sm text-gray-800 bg-white border border-gray-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-400"
                  />
                ) : (
                  <p className="text-sm font-semibold text-gray-800">{form.address}</p>
                )}
              </div>
            </div>
            {editing && (
              <button
                onClick={handleSave}
                className="mt-4 bg-blue-700 text-white text-sm font-semibold px-6 py-2.5 rounded-lg hover:bg-blue-800 transition-colors flex items-center gap-2"
              >
                <Icons.Save className="w-4 h-4" />
                Save Changes
              </button>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
