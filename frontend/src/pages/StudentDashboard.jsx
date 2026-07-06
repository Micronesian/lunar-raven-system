import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { apiGet } from "../config/api";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SidebarNavigation from "../components/SidebarNavigation";
import DashboardOverviewStats from "../components/DashboardOverviewStats";
import UpcomingEventsStrip from "../components/UpcomingEventsStrip";

const colors = {
  primary: "#5645d4",
  primaryDeep: "#3a2a99",
  ink: "#1a1a1a",
  charcoal: "#37352f",
  slate: "#5d5b54",
  muted: "#bbb8b1",
  canvas: "#ffffff",
  surface: "#f6f5f4",
  hairline: "#e5e3df",
  lavender: "#e6e0f5",
  mint: "#d9f3e1",
  sky: "#dcecfa",
  peach: "#ffe8d4",
  rose: "#fde0ec",
  yellowBold: "#f9e79f",
};

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token =
    typeof localStorage !== "undefined" ? localStorage.getItem("token") : null;
  const userRaw =
    typeof localStorage !== "undefined" ? localStorage.getItem("user") : null;
  const user = userRaw ? JSON.parse(userRaw) : null;

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    let cancelled = false;
    async function load() {
      try {
        setLoading(true);
        const res = await apiGet("/api/student/dashboard");
        if (!cancelled) {
          setData(res);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Failed to load dashboard");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [token, navigate]);

  const studentInfo = data?.studentInfo ?? {
    name: user?.name || user?.fullName || "Student",
    enrollmentNumber: user?.enrollmentNumber || user?.enrollment || "—",
    course: user?.course || "—",
    semester: user?.semester || "—",
  };

  const stats = data?.stats ?? {};
  const events = data?.events ?? data?.upcomingEvents ?? [];

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
        backgroundColor: colors.surface,
      }}
    >
      <Header
        isAuthenticated={!!token}
        studentName={studentInfo.name}
        photoUrl={user?.photoUrl || user?.avatar || ""}
      />

      <div className="flex flex-1">
        {/* Desktop sidebar */}
        <div className="hidden lg:block">
          <SidebarNavigation currentPage="/dashboard" />
        </div>

        {/* Main content */}
        <main className="flex-1 min-w-0">
          <div className="mx-auto max-w-[1100px] px-5 py-8 md:px-8 md:py-10">
            {/* Intro / greeting */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mb-8"
            >
              <h1
                className="text-[36px] font-semibold leading-[1.20] tracking-[-0.5px]"
                style={{ color: colors.ink }}
              >
                Student Dashboard
              </h1>
              <p
                className="mt-2 text-[16px] leading-[1.55]"
                style={{ color: colors.slate }}
              >
                Your all-in-one portal for academics, fees, attendance, and
                campus updates.
              </p>
            </motion.div>

            {/* Loading */}
            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-36 rounded-xl border bg-white"
                      style={{ borderColor: colors.hairline }}
                    >
                      <div className="animate-pulse p-5 space-y-3">
                        <div
                          className="h-9 w-9 rounded-lg"
                          style={{ backgroundColor: colors.hairline }}
                        />
                        <div
                          className="h-6 w-20 rounded"
                          style={{ backgroundColor: colors.hairline }}
                        />
                        <div
                          className="h-4 w-32 rounded"
                          style={{ backgroundColor: colors.hairline }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  className="h-48 rounded-xl border bg-white"
                  style={{ borderColor: colors.hairline }}
                >
                  <div className="animate-pulse p-5 space-y-3">
                    <div
                      className="h-5 w-40 rounded"
                      style={{ backgroundColor: colors.hairline }}
                    />
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-4">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <div
                          key={i}
                          className="h-28 rounded-lg"
                          style={{ backgroundColor: colors.hairline }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Error */}
            {!loading && error && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="rounded-xl border bg-white p-6"
                style={{ borderColor: colors.hairline }}
              >
                <p className="text-sm font-medium" style={{ color: "#e03131" }}>
                  {error}
                </p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-3 inline-flex items-center justify-center text-sm font-medium outline-none transition-all duration-200 active:scale-95"
                  style={{
                    backgroundColor: colors.primary,
                    color: "#ffffff",
                    borderRadius: 8,
                    padding: "10px 18px",
                  }}
                >
                  Retry
                </button>
              </motion.div>
            )}

            {/* Content */}
            {!loading && !error && (
              <div className="space-y-10">
                <DashboardOverviewStats
                  studentInfo={studentInfo}
                  stats={stats}
                />
                <UpcomingEventsStrip events={events} />

                {/* Inline CTA band */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="rounded-xl border p-6 md:p-8"
                  style={{
                    backgroundColor: colors.lavender,
                    borderColor: "transparent",
                  }}
                >
                  <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3
                        className="text-[22px] font-semibold leading-[1.30] tracking-[-0.2px]"
                        style={{ color: colors.ink }}
                      >
                        Need to check your fees or attendance?
                      </h3>
                      <p
                        className="mt-1 text-[15px] leading-[1.55]"
                        style={{ color: colors.slate }}
                      >
                        Jump straight to your fee statement or attendance
                        calendar from the sidebar.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => navigate("/fees")}
                        className="inline-flex items-center justify-center text-sm font-medium outline-none transition-all duration-200 active:scale-95"
                        style={{
                          backgroundColor: colors.primary,
                          color: "#ffffff",
                          borderRadius: 8,
                          padding: "10px 18px",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.backgroundColor =
                            "#4534b3")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.backgroundColor =
                            colors.primary)
                        }
                      >
                        View Fees
                      </button>
                      <button
                        onClick={() => navigate("/attendance")}
                        className="inline-flex items-center justify-center text-sm font-medium outline-none transition-all duration-200 active:scale-95"
                        style={{
                          backgroundColor: "transparent",
                          color: colors.ink,
                          border: `1px solid ${colors.hairline}`,
                          borderRadius: 8,
                          padding: "10px 18px",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.backgroundColor =
                            "rgba(255,255,255,0.6)")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.backgroundColor =
                            "transparent")
                        }
                      >
                        Attendance
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
