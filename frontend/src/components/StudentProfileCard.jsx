import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Calendar, GraduationCap, BookOpen, Hash, User } from "lucide-react";

export default function StudentProfileCard({ profile }) {
  const p = profile ?? {};

  const fullName = [p.firstName, p.lastName].filter(Boolean).join(" ") || "Student";
  const photoUrl = p.photoUrl || "";
  const email = p.email || "—";
  const phone = p.phone || "—";
  const address = p.address || "—";
  const dob = p.dateOfBirth || "—";
  const rollNumber = p.rollNumber || "—";
  const department = p.department || "—";
  const course = p.course || "—";
  const year = p.year || "—";
  const semester = p.semester || "—";
  const bio = p.bio || "";

  const fieldGroups = [
    {
      title: "Academic Info",
      icon: GraduationCap,
      rows: [
        { label: "Roll Number", value: rollNumber, icon: Hash },
        { label: "Department", value: department, icon: BookOpen },
        { label: "Course", value: course, icon: BookOpen },
        { label: "Year", value: year, icon: Calendar },
        { label: "Semester", value: semester, icon: Calendar },
      ],
    },
    {
      title: "Contact Info",
      icon: User,
      rows: [
        { label: "Email", value: email, icon: Mail },
        { label: "Phone", value: phone, icon: Phone },
        { label: "Address", value: address, icon: MapPin },
        { label: "Date of Birth", value: dob, icon: Calendar },
      ],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full"
    >
      <div
        className="rounded-[12px] border bg-white p-6 md:p-8"
        style={{
          borderColor: "#e5e3df",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
        }}
      >
        {/* Header */}
        <div className="flex items-start gap-5">
          <div className="shrink-0">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt={fullName}
                className="h-20 w-20 rounded-full object-cover"
                style={{ border: "1px solid #e5e3df" }}
              />
            ) : (
              <div
                className="flex h-20 w-20 items-center justify-center rounded-full"
                style={{ backgroundColor: "#e6e0f5", color: "#5645d4" }}
              >
                <User size={32} />
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h2
              className="text-[22px] font-semibold leading-[1.3] tracking-[-0.2px]"
              style={{ color: "#1a1a1a", fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
            >
              {fullName}
            </h2>
            <p
              className="mt-1 text-[14px] font-normal leading-[1.5]"
              style={{ color: "#5d5b54", fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
            >
              {department !== "—" ? `${department}` : ""}
              {department !== "—" && course !== "—" ? " · " : ""}
              {course !== "—" ? course : ""}
            </p>

            {bio ? (
              <p
                className="mt-3 text-[14px] font-normal leading-[1.55]"
                style={{ color: "#37352f", fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
              >
                {bio}
              </p>
            ) : null}
          </div>
        </div>

        {/* Divider */}
        <div className="my-6 h-px w-full" style={{ backgroundColor: "#e5e3df" }} />

        {/* Info groups */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {fieldGroups.map((group) => {
            const GroupIcon = group.icon;
            return (
              <div key={group.title}>
                <div className="mb-3 flex items-center gap-2">
                  <GroupIcon size={16} style={{ color: "#5645d4" }} />
                  <h3
                    className="text-[13px] font-semibold uppercase tracking-[1px]"
                    style={{ color: "#1a1a1a", fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
                  >
                    {group.title}
                  </h3>
                </div>
                <div className="space-y-3">
                  {group.rows.map((row) => {
                    const RowIcon = row.icon;
                    return (
                      <div key={row.label} className="flex items-start gap-3">
                        <div className="mt-0.5 shrink-0">
                          <RowIcon size={14} style={{ color: "#bbb8b1" }} />
                        </div>
                        <div className="min-w-0">
                          <p
                            className="text-[11px] font-semibold uppercase tracking-[1px]"
                            style={{ color: "#a4a097", fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
                          >
                            {row.label}
                          </p>
                          <p
                            className="mt-0.5 text-[14px] font-medium leading-[1.5]"
                            style={{ color: "#1a1a1a", fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif" }}
                          >
                            {row.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
