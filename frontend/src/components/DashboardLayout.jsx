import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import * as Icons from "lucide-react";

const navItems = [
  { path: "/dashboard", icon: "LayoutDashboard", label: "Dashboard" },
  { path: "/dashboard/fees", icon: "CreditCard", label: "Fees" },
  { path: "/dashboard/courses", icon: "BookOpen", label: "Courses" },
  { path: "/dashboard/attendance", icon: "CalendarCheck", label: "Attendance" },
  { path: "/dashboard/profile", icon: "UserCircle", label: "Profile" },
];

export default function DashboardLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [student, setStudent] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem("obc_student");
    if (!data) { navigate("/login"); return; }
    setStudent(JSON.parse(data));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("obc_student");
    navigate("/login");
  };

  if (!student) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Overlay (mobile) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-blue-900 text-white z-30 flex flex-col transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 md:static md:flex`}
      >
        {/* College Logo */}
        <div className="p-5 border-b border-blue-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center shrink-0">
              <Icons.GraduationCap className="w-5 h-5 text-blue-900" />
            </div>
            <div>
              <p className="text-sm font-bold leading-tight">Oxford Business</p>
              <p className="text-xs text-blue-300 leading-tight">College Patna</p>
            </div>
          </div>
        </div>

        {/* Student Info */}
        <div className="p-5 border-b border-blue-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">
              {student.name?.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate">{student.name}</p>
              <p className="text-xs text-blue-300 truncate">{student.roll}</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = Icons?.[item.icon] || Icons.HelpCircle;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors
                  ${isActive ? "bg-white text-blue-900" : "text-blue-200 hover:bg-blue-800 hover:text-white"}`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-blue-800">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm text-blue-200 hover:bg-blue-800 hover:text-white transition-colors"
          >
            <Icons.LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button
              className="md:hidden text-gray-600"
              onClick={() => setSidebarOpen(true)}
            >
              <Icons.Menu className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-base font-semibold text-gray-900">
                {navItems.find((n) => n.path === location.pathname)?.label || "Dashboard"}
              </h1>
              <p className="text-xs text-gray-400">Oxford Business College Patna</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-gray-800">{student.name}</p>
              <p className="text-xs text-gray-400">{student.course} · {student.semester}</p>
            </div>
            <div className="w-9 h-9 bg-blue-700 rounded-full flex items-center justify-center text-white font-bold text-sm">
              {student.name?.charAt(0)}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
