import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  CreditCard,
  BookOpen,
  CalendarCheck,
  User,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Dashboard", route: "/dashboard", icon: LayoutDashboard },
  { label: "Fees", route: "/fees", icon: CreditCard },
  { label: "Courses", route: "/courses", icon: BookOpen },
  { label: "Attendance", route: "/attendance", icon: CalendarCheck },
  { label: "Profile", route: "/profile", icon: User },
];

export default function SidebarNavigation({ currentPage }) {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const activeRoute = currentPage || location.pathname;

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="flex flex-col h-screen sticky top-0 border-r border-[#e5e3df] bg-white select-none"
      style={{
        width: collapsed ? 72 : 260,
        fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
        transition: "width 0.25s ease",
      }}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between px-5 h-16 border-b border-[#e5e3df]">
        <Link
          to="/"
          className="flex items-center gap-3 min-w-0"
          title="College Portal"
        >
          <div className="shrink-0 w-8 h-8 rounded-lg bg-[#5645d4] flex items-center justify-center text-white">
            <GraduationCap size={18} strokeWidth={2} />
          </div>
          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.span
                key="brand-text"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.2 }}
                className="font-semibold text-[15px] text-[#1a1a1a] truncate"
              >
                College Portal
              </motion.span>
            )}
          </AnimatePresence>
        </Link>

        <button
          onClick={() => setCollapsed((c) => !c)}
          className="shrink-0 w-7 h-7 rounded-md hover:bg-[#f6f5f4] flex items-center justify-center text-[#787671] transition-colors"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = activeRoute === item.route;
          const Icon = item.icon;
          return (
            <Link
              key={item.route}
              to={item.route}
              className={[
                "group flex items-center gap-3 rounded-lg px-3 py-[10px] text-sm font-medium transition-colors",
                isActive
                  ? "bg-[#e6e0f5] text-[#3a2a99]"
                  : "text-[#5d5b54] hover:bg-[#f6f5f4] hover:text-[#1a1a1a]",
              ].join(" ")}
              title={collapsed ? item.label : undefined}
            >
              <span className="shrink-0">
                <Icon
                  size={18}
                  strokeWidth={isActive ? 2.2 : 1.8}
                  className={isActive ? "text-[#5645d4]" : "text-[#787671] group-hover:text-[#5645d4]"}
                />
              </span>
              <AnimatePresence initial={false}>
                {!collapsed && (
                  <motion.span
                    key={`label-${item.route}`}
                    initial={{ opacity: 0, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -4 }}
                    transition={{ duration: 0.18 }}
                    className="truncate"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          );
        })}
      </nav>

      {/* Bottom hint / footer area */}
      <div className="px-3 pb-4">
        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.div
              key="sidebar-footer"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.2 }}
              className="rounded-lg border border-[#e5e3df] bg-[#fafaf9] px-3 py-3"
            >
              <p className="text-[11px] font-medium uppercase tracking-[1px] text-[#bbb8b1] mb-1">
                Need help?
              </p>
              <p className="text-[13px] text-[#5d5b54] leading-snug">
                Contact the admin office for fee, course, or attendance queries.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  );
}
