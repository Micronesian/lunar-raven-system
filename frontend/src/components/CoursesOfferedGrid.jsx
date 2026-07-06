import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Users, ChevronRight } from 'lucide-react';
import { apiGet } from '../config/api';

const cardTints = [
  { bg: '#f9e79f', text: '#37352f' },   // yellow-bold
  { bg: '#ffe8d4', text: '#37352f' },   // peach
  { bg: '#fde0ec', text: '#37352f' },   // rose
  { bg: '#d9f3e1', text: '#37352f' },   // mint
  { bg: '#dcecfa', text: '#37352f' },   // sky
  { bg: '#e6e0f5', text: '#37352f' },   // lavender
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export default function CoursesOfferedGrid() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function fetchCourses() {
      try {
        setLoading(true);
        const data = await apiGet('/api/courses');
        if (!cancelled) {
          setCourses(Array.isArray(data) ? data : data?.courses ?? []);
        }
      } catch (err) {
        if (!cancelled) setError(err?.message || 'Failed to load courses');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchCourses();
    return () => { cancelled = true; };
  }, []);

  const displayCourses = courses.length > 0 ? courses : [
    { id: 1, title: 'Computer Science & Engineering', description: 'Build the future with cutting-edge software, AI, and systems design.', duration: '4 Years', seats: 120 },
    { id: 2, title: 'Business Administration', description: 'Lead organizations with strategy, finance, and entrepreneurial thinking.', duration: '3 Years', seats: 80 },
    { id: 3, title: 'Electronics & Communication', description: 'Master circuits, signals, and next-gen communication technologies.', duration: '4 Years', seats: 60 },
    { id: 4, title: 'Data Science & Analytics', description: 'Turn raw data into actionable insights using ML and statistics.', duration: '3 Years', seats: 50 },
    { id: 5, title: 'Mechanical Engineering', description: 'Design, analyze, and manufacture machines that move the world.', duration: '4 Years', seats: 90 },
    { id: 6, title: 'Psychology & Behavioral Sciences', description: 'Understand the human mind and behavior through research and practice.', duration: '3 Years', seats: 40 },
  ];

  return (
    <section id="courses" className="w-full py-16 md:py-24" style={{ backgroundColor: '#ffffff' }}>
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span
            className="inline-block mb-3"
            style={{
              fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
              fontSize: 11,
              fontWeight: 600,
              lineHeight: 1.4,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              color: '#787671',
            }}
          >
            Academic Programs
          </span>
          <h2
            className="mb-3"
            style={{
              fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
              fontSize: 36,
              fontWeight: 600,
              lineHeight: 1.2,
              letterSpacing: '-0.5px',
              color: '#1a1a1a',
            }}
          >
            Courses Offered
          </h2>
          <p
            style={{
              fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
              fontSize: 18,
              fontWeight: 400,
              lineHeight: 1.5,
              color: '#5d5b54',
              maxWidth: 560,
            }}
          >
            Explore our diverse range of programs designed to prepare you for a successful career.
          </p>
        </motion.div>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="rounded-xl border animate-pulse"
                style={{
                  backgroundColor: '#f6f5f4',
                  borderColor: '#e5e3df',
                  padding: 32,
                  minHeight: 220,
                }}
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <div
            className="rounded-xl border"
            style={{
              backgroundColor: '#fff5f5',
              borderColor: '#e5e3df',
              padding: 24,
              color: '#e03131',
              fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
            }}
          >
            {error}
          </div>
        )}

        {!loading && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {(displayCourses ?? []).map((course, idx) => {
              const tint = cardTints[idx % cardTints.length];
              return (
                <motion.div
                  key={course?.id ?? idx}
                  variants={itemVariants}
                  whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300 } }}
                  className="group cursor-pointer rounded-xl border transition-shadow duration-300 hover:shadow-lg"
                  style={{
                    backgroundColor: tint.bg,
                    borderColor: 'transparent',
                    padding: 32,
                    color: tint.text,
                  }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="flex items-center justify-center rounded-lg"
                      style={{
                        width: 40,
                        height: 40,
                        backgroundColor: 'rgba(255,255,255,0.6)',
                      }}
                    >
                      <BookOpen size={20} style={{ color: '#3a2a99' }} />
                    </div>
                    <ChevronRight
                      size={18}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{ color: '#5d5b54', marginTop: 4 }}
                    />
                  </div>

                  <h3
                    className="mb-2"
                    style={{
                      fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                      fontSize: 18,
                      fontWeight: 600,
                      lineHeight: 1.4,
                      color: '#1a1a1a',
                    }}
                  >
                    {course?.title ?? 'Untitled Course'}
                  </h3>

                  <p
                    className="mb-5"
                    style={{
                      fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                      fontSize: 14,
                      fontWeight: 400,
                      lineHeight: 1.5,
                      color: '#5d5b54',
                    }}
                  >
                    {course?.description ?? ''}
                  </p>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} style={{ color: '#787671' }} />
                      <span
                        style={{
                          fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                          fontSize: 13,
                          fontWeight: 500,
                          lineHeight: 1.4,
                          color: '#5d5b54',
                        }}
                      >
                        {course?.duration ?? 'N/A'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users size={14} style={{ color: '#787671' }} />
                      <span
                        style={{
                          fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                          fontSize: 13,
                          fontWeight: 500,
                          lineHeight: 1.4,
                          color: '#5d5b54',
                        }}
                      >
                        {course?.seats ?? 0} seats
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}
