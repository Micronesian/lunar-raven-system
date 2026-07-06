import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Clock, User, ChevronDown, ChevronUp, GraduationCap, CalendarDays } from 'lucide-react';

const cardTintColors = [
  { bg: '#ffe8d4', text: '#37352f', label: 'peach' },
  { bg: '#fde0ec', text: '#37352f', label: 'rose' },
  { bg: '#d9f3e1', text: '#37352f', label: 'mint' },
  { bg: '#e6e0f5', text: '#37352f', label: 'lavender' },
  { bg: '#dcecfa', text: '#37352f', label: 'sky' },
  { bg: '#fef7d6', text: '#37352f', label: 'yellow' },
];

function getTintForIndex(index) {
  return cardTintColors[index % cardTintColors.length];
}

function formatDuration(duration) {
  if (!duration) return '—';
  if (typeof duration === 'number') return `${duration} hrs`;
  return String(duration);
}

function formatCredits(credits) {
  if (credits == null) return '—';
  return `${credits} ${credits === 1 ? 'Credit' : 'Credits'}`;
}

export default function CoursesListSection({ courses }) {
  const safeCourses = courses ?? [];
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="w-full">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2
            className="text-[28px] font-semibold leading-[1.25] tracking-[-0.5px]"
            style={{ fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif', color: '#1a1a1a' }}
          >
            My Courses
          </h2>
          <p
            className="mt-1 text-[16px] font-normal leading-[1.55]"
            style={{ fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif', color: '#5d5b54' }}
          >
            Current semester classes and subject details
          </p>
        </div>
        <div
          className="hidden items-center gap-2 rounded-[8px] px-3 py-1.5 sm:flex"
          style={{ backgroundColor: '#f6f5f4' }}
        >
          <GraduationCap size={16} style={{ color: '#787671' }} />
          <span
            className="text-[13px] font-semibold leading-[1.4]"
            style={{ fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif', color: '#5d5b54' }}
          >
            {safeCourses.length} {safeCourses.length === 1 ? 'Course' : 'Courses'}
          </span>
        </div>
      </div>

      {safeCourses.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center justify-center rounded-[12px] border py-16"
          style={{ borderColor: '#e5e3df', backgroundColor: '#fafaf9' }}
        >
          <BookOpen size={40} style={{ color: '#bbb8b1' }} />
          <p
            className="mt-4 text-[16px] font-medium leading-[1.55]"
            style={{ fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif', color: '#787671' }}
          >
            No courses enrolled yet
          </p>
          <p
            className="mt-1 text-[14px] font-normal leading-[1.5]"
            style={{ fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif', color: '#a4a097' }}
          >
            Your enrolled courses will appear here once registration is complete.
          </p>
        </motion.div>
      ) : (
        <div className="flex flex-col gap-4">
          {safeCourses.map((course, index) => {
            const tint = getTintForIndex(index);
            const isExpanded = expandedIndex === index;
            const subjects = course?.subjects ?? [];
            const faculty = course?.faculty ?? course?.instructor ?? null;

            return (
              <motion.div
                key={course?.id ?? index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="overflow-hidden rounded-[12px] border transition-all duration-300"
                style={{
                  borderColor: '#e5e3df',
                  backgroundColor: '#ffffff',
                  boxShadow: isExpanded ? '0 4px 12px rgba(0,0,0,0.15)' : '0 1px 3px rgba(0,0,0,0.1)',
                }}
              >
                {/* Course header row */}
                <button
                  onClick={() => toggleExpand(index)}
                  className="flex w-full items-center justify-between p-5 text-left transition-colors duration-200 hover:bg-[#fafaf9]"
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px]"
                      style={{ backgroundColor: tint.bg }}
                    >
                      <BookOpen size={18} style={{ color: tint.text }} />
                    </div>
                    <div>
                      <h3
                        className="text-[18px] font-semibold leading-[1.4]"
                        style={{ fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif', color: '#1a1a1a' }}
                      >
                        {course?.name ?? course?.title ?? 'Untitled Course'}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-3">
                        {course?.code && (
                          <span
                            className="text-[12px] font-medium leading-[1.4]"
                            style={{ fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif', color: '#787671' }}
                          >
                            {course.code}
                          </span>
                        )}
                        <span
                          className="text-[12px] font-medium leading-[1.4]"
                          style={{ fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif', color: '#787671' }}
                        >
                          {formatCredits(course?.credits)}
                        </span>
                        {course?.schedule && (
                          <span
                            className="flex items-center gap-1 text-[12px] font-medium leading-[1.4]"
                            style={{ fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif', color: '#787671' }}
                          >
                            <CalendarDays size={12} />
                            {course.schedule}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {course?.status && (
                      <span
                        className="hidden rounded-[9999px] px-2.5 py-1 text-[11px] font-semibold uppercase leading-[1.4] tracking-[1px] sm:inline-block"
                        style={{
                          fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                          backgroundColor: course.status === 'active' || course.status === 'ongoing' ? '#d9f3e1' : '#f0eeec',
                          color: course.status === 'active' || course.status === 'ongoing' ? '#1aae39' : '#5d5b54',
                        }}
                      >
                        {course.status}
                      </span>
                    )}
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-[6px] transition-colors duration-200"
                      style={{ backgroundColor: isExpanded ? '#f0eeec' : 'transparent' }}
                    >
                      {isExpanded ? (
                        <ChevronUp size={18} style={{ color: '#5d5b54' }} />
                      ) : (
                        <ChevronDown size={18} style={{ color: '#5d5b54' }} />
                      )}
                    </div>
                  </div>
                </button>

                {/* Expanded details */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div
                        className="border-t px-5 pb-5 pt-4"
                        style={{ borderColor: '#e5e3df' }}
                      >
                        {/* Description */}
                        {course?.description && (
                          <p
                            className="mb-4 text-[14px] font-normal leading-[1.5]"
                            style={{ fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif', color: '#5d5b54' }}
                          >
                            {course.description}
                          </p>
                        )}

                        {/* Meta row */}
                        <div className="mb-4 flex flex-wrap items-center gap-4">
                          {faculty && (
                            <div className="flex items-center gap-2">
                              <User size={14} style={{ color: '#787671' }} />
                              <span
                                className="text-[13px] font-medium leading-[1.4]"
                                style={{ fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif', color: '#37352f' }}
                              >
                                {typeof faculty === 'string' ? faculty : faculty?.name ?? 'Instructor'}
                              </span>
                            </div>
                          )}
                          {course?.duration && (
                            <div className="flex items-center gap-2">
                              <Clock size={14} style={{ color: '#787671' }} />
                              <span
                                className="text-[13px] font-medium leading-[1.4]"
                                style={{ fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif', color: '#37352f' }}
                              >
                                {formatDuration(course.duration)}
                              </span>
                            </div>
                          )}
                          {course?.semester && (
                            <div className="flex items-center gap-2">
                              <CalendarDays size={14} style={{ color: '#787671' }} />
                              <span
                                className="text-[13px] font-medium leading-[1.4]"
                                style={{ fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif', color: '#37352f' }}
                              >
                                {course.semester}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Subjects list */}
                        {subjects.length > 0 && (
                          <div>
                            <h4
                              className="mb-3 text-[13px] font-semibold uppercase leading-[1.4] tracking-[1px]"
                              style={{ fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif', color: '#a4a097' }}
                            >
                              Subjects
                            </h4>
                            <div className="flex flex-col gap-2">
                              {subjects.map((subject, sIndex) => {
                                const sTint = getTintForIndex(index + sIndex + 1);
                                return (
                                  <motion.div
                                    key={subject?.id ?? sIndex}
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.25, delay: sIndex * 0.04 }}
                                    className="flex items-center justify-between rounded-[8px] border px-4 py-3"
                                    style={{
                                      borderColor: '#e5e3df',
                                      backgroundColor: '#fafaf9',
                                    }}
                                  >
                                    <div className="flex items-center gap-3">
                                      <div
                                        className="h-2 w-2 shrink-0 rounded-full"
                                        style={{ backgroundColor: sTint.bg }}
                                      />
                                      <span
                                        className="text-[14px] font-medium leading-[1.5]"
                                        style={{ fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif', color: '#37352f' }}
                                      >
                                        {subject?.name ?? subject?.title ?? 'Untitled Subject'}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                      {subject?.code && (
                                        <span
                                          className="text-[12px] font-medium leading-[1.4]"
                                          style={{ fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif', color: '#a4a097' }}
                                        >
                                          {subject.code}
                                        </span>
                                      )}
                                      {subject?.credits != null && (
                                        <span
                                          className="rounded-[6px] px-2 py-0.5 text-[11px] font-semibold leading-[1.4]"
                                          style={{
                                            fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
                                            backgroundColor: '#f0eeec',
                                            color: '#5d5b54',
                                          }}
                                        >
                                          {subject.credits} cr
                                        </span>
                                      )}
                                    </div>
                                  </motion.div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
