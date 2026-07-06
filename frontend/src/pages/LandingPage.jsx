import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import campusImg from "../assets/university_college_campus_building.jpg";
import studentsImg from "../assets/students_studying_library.jpg";
import classroomImg from "../assets/college_classroom_lecture.jpg";
import graduationImg from "../assets/education_graduation_ceremony.jpg";

const features = [
  { icon: "LayoutDashboard", title: "Student Dashboard", desc: "Personalized portal with all your academic data in one place.", color: "bg-blue-50" },
  { icon: "CreditCard", title: "Fee Management", desc: "Track payments, view dues, and download receipts instantly.", color: "bg-green-50" },
  { icon: "BookOpen", title: "Course Enrollment", desc: "View enrolled courses, subjects, faculty and timetable.", color: "bg-purple-50" },
  { icon: "CalendarCheck", title: "Attendance Tracking", desc: "Subject-wise attendance with calendar view and history.", color: "bg-orange-50" },
  { icon: "UserCircle", title: "Student Profile", desc: "Manage personal details and academic information.", color: "bg-pink-50" },
  { icon: "Bell", title: "Notifications", desc: "Stay updated with college announcements and events.", color: "bg-teal-50" },
];

const courses = [
  { name: "BBA", full: "Bachelor of Business Administration", duration: "3 Years", seats: "60" },
  { name: "BCA", full: "Bachelor of Computer Applications", duration: "3 Years", seats: "60" },
  { name: "MBA", full: "Master of Business Administration", duration: "2 Years", seats: "40" },
  { name: "MCA", full: "Master of Computer Applications", duration: "2 Years", seats: "40" },
  { name: "B.Com", full: "Bachelor of Commerce", duration: "3 Years", seats: "80" },
  { name: "M.Com", full: "Master of Commerce", duration: "2 Years", seats: "40" },
];

const stats = [
  { value: "5000+", label: "Students Enrolled" },
  { value: "200+", label: "Faculty Members" },
  { value: "25+", label: "Years of Excellence" },
  { value: "95%", label: "Placement Rate" },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-inter">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center">
              <Icons.GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-blue-800 leading-tight">Oxford Business College</p>
              <p className="text-xs text-gray-500 leading-tight">Patna, Bihar</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm text-gray-600 hover:text-blue-700 transition-colors">About</a>
            <a href="#courses" className="text-sm text-gray-600 hover:text-blue-700 transition-colors">Courses</a>
            <a href="#features" className="text-sm text-gray-600 hover:text-blue-700 transition-colors">Features</a>
            <a href="#contact" className="text-sm text-gray-600 hover:text-blue-700 transition-colors">Contact</a>
            <button
              onClick={() => navigate("/login")}
              className="bg-blue-700 text-white text-sm font-medium px-5 py-2 rounded-lg hover:bg-blue-800 transition-colors"
            >
              Student Login
            </button>
          </div>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            <Icons.Menu className="w-6 h-6 text-gray-700" />
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
            <a href="#about" className="text-sm text-gray-600">About</a>
            <a href="#courses" className="text-sm text-gray-600">Courses</a>
            <a href="#features" className="text-sm text-gray-600">Features</a>
            <a href="#contact" className="text-sm text-gray-600">Contact</a>
            <button onClick={() => navigate("/login")} className="bg-blue-700 text-white text-sm font-medium px-5 py-2 rounded-lg">
              Student Login
            </button>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative bg-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img src={campusImg} alt="Campus" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-36 flex flex-col md:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex-1"
          >
            <span className="inline-block bg-blue-600 text-blue-100 text-xs font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">
              Welcome to OBC Patna
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Oxford Business<br />College Patna
            </h1>
            <p className="text-lg text-blue-200 mb-8 max-w-lg leading-relaxed">
              Empowering students with quality education and a seamless digital experience. Manage your academics, fees, and attendance all in one place.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate("/login")}
                className="bg-white text-blue-900 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
              >
                <Icons.LogIn className="w-4 h-4" />
                Student Portal Login
              </button>
              <a href="#courses" className="border border-blue-400 text-white font-medium px-8 py-3 rounded-lg hover:bg-blue-800 transition-colors">
                Explore Courses
              </a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex-1 hidden md:block"
          >
            <img src={graduationImg} alt="Graduation" className="rounded-2xl shadow-2xl w-full max-w-md ml-auto" />
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <p className="text-3xl md:text-4xl font-bold">{s.value}</p>
              <p className="text-blue-200 text-sm mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img src={studentsImg} alt="Students" className="rounded-2xl shadow-lg w-full" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-700 text-sm font-semibold uppercase tracking-wide">About Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-5">
              Shaping Future Business Leaders
            </h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              Oxford Business College Patna has been at the forefront of business education in Bihar for over 25 years. We offer a dynamic learning environment that combines academic excellence with practical industry exposure.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our state-of-the-art campus, experienced faculty, and industry partnerships ensure that every student graduates ready to lead in the modern business world.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "Award", text: "NAAC Accredited" },
                { icon: "Users", text: "Expert Faculty" },
                { icon: "Building2", text: "Modern Campus" },
                { icon: "Briefcase", text: "Industry Tie-ups" },
              ].map((item, i) => {
                const ItemIcon = Icons[item.icon] || Icons.HelpCircle;
                return (
                  <div key={i} className="flex items-center gap-2 text-gray-700">
                    <ItemIcon className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium">{item.text}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-blue-700 text-sm font-semibold uppercase tracking-wide">Programs Offered</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Our Courses</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">Choose from a wide range of undergraduate and postgraduate programs designed for tomorrow's leaders.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-blue-700">{course.name}</span>
                  <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">{course.duration}</span>
                </div>
                <p className="text-gray-700 font-medium mb-3">{course.full}</p>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Icons.Users className="w-4 h-4" />
                  <span>{course.seats} Seats Available</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-blue-700 text-sm font-semibold uppercase tracking-wide">Student Portal</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Everything You Need</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">Our digital student portal brings all your academic needs under one roof.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => {
              const Icon = Icons?.[f.icon] || Icons.HelpCircle;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className={`${f.color} rounded-xl p-6 border border-transparent hover:border-blue-100 transition-all`}
                >
                  <div className="bg-white w-12 h-12 rounded-lg flex items-center justify-center shadow-sm mb-4">
                    <Icon className="w-6 h-6 text-blue-700" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Classroom Image Banner */}
      <section className="relative py-0">
        <img src={classroomImg} alt="Classroom" className="w-full h-64 object-cover" />
        <div className="absolute inset-0 bg-blue-900 bg-opacity-70 flex items-center justify-center">
          <div className="text-center text-white px-6">
            <h2 className="text-2xl md:text-4xl font-bold mb-4">Ready to Access Your Student Portal?</h2>
            <p className="text-blue-200 mb-6 max-w-lg mx-auto">Login with your Student ID to manage fees, attendance, courses and more.</p>
            <button
              onClick={() => navigate("/login")}
              className="bg-white text-blue-900 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Login to Portal
            </button>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-blue-700 text-sm font-semibold uppercase tracking-wide">Get In Touch</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">Contact Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: "MapPin", title: "Address", lines: ["Oxford Business College", "Bailey Road, Patna", "Bihar - 800001"] },
              { icon: "Phone", title: "Phone", lines: ["+91 612-2345678", "+91 98765-43210", "Mon–Sat, 9am–5pm"] },
              { icon: "Mail", title: "Email", lines: ["info@obcpatna.edu.in", "admissions@obcpatna.edu.in", "support@obcpatna.edu.in"] },
            ].map((c, i) => {
              const Icon = Icons[c.icon] || Icons.HelpCircle;
              return (
                <div key={i} className="bg-white rounded-xl border border-gray-200 p-6 text-center">
                  <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-blue-700" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-3">{c.title}</h3>
                  {c.lines.map((l, j) => (
                    <p key={j} className="text-gray-500 text-sm">{l}</p>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center">
              <Icons.GraduationCap className="w-5 h-5 text-blue-900" />
            </div>
            <div>
              <p className="font-bold text-sm">Oxford Business College Patna</p>
              <p className="text-blue-300 text-xs">Empowering Minds Since 1999</p>
            </div>
          </div>
          <p className="text-blue-300 text-sm text-center">© 2024 Oxford Business College Patna. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-blue-300">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#courses" className="hover:text-white transition-colors">Courses</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
