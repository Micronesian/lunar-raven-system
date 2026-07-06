import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, ArrowRight } from 'lucide-react';

const tintMap = [
  { bg: '#fde0ec', text: '#37352f', accent: '#a02e6d' },   // rose
  { bg: '#d9f3e1', text: '#37352f', accent: '#1aae39' },   // mint
  { bg: '#dcecfa', text: '#37352f', accent: '#0075de' },   // sky
  { bg: '#fef7d6', text: '#37352f', accent: '#dd5b00' },   // yellow
  { bg: '#e6e0f5', text: '#37352f', accent: '#7b3ff2' },   // lavender
  { bg: '#ffe8d4', text: '#37352f', accent: '#dd5b00' },   // peach
];

function formatDate(dateInput) {
  if (!dateInput) return 'TBA';
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return String(dateInput);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatTime(timeInput) {
  if (!timeInput) return '';
  if (typeof timeInput === 'string' && timeInput.includes(':')) return timeInput;
  return '';
}

export default function UpcomingEventsStrip({ events }) {
  const safeEvents = (events ?? []).slice(0, 6);

  return (
    <section className="w-full">
      <div className="flex items-center justify-between mb-5">
        <h3
          className="text-[22px] font-semibold leading-[1.30] tracking-[-0.2px]"
          style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif", color: '#1a1a1a' }}
        >
          Upcoming Events
        </h3>
        <button
          className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-200 hover:underline"
          style={{ fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif", color: '#5645d4' }}
        >
          View all
          <ArrowRight size={14} />
        </button>
      </div>

      {safeEvents.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-xl border p-6 text-center"
          style={{
            backgroundColor: '#fafaf9',
            borderColor: '#e5e3df',
            fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
          }}
        >
          <p className="text-sm" style={{ color: '#5d5b54' }}>
            No upcoming events right now.
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {safeEvents.map((evt, idx) => {
            const tint = tintMap[idx % tintMap.length];
            const title = evt?.title ?? evt?.name ?? 'Untitled Event';
            const date = formatDate(evt?.date ?? evt?.eventDate ?? evt?.startDate);
            const time = formatTime(evt?.time ?? evt?.startTime);
            const location = evt?.location ?? evt?.venue ?? '';
            const type = evt?.type ?? evt?.category ?? '';

            return (
              <motion.article
                key={evt?.id ?? `event-${idx}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ y: -2, boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}
                className="relative flex flex-col rounded-xl border p-5 transition-shadow duration-300 cursor-pointer"
                style={{
                  backgroundColor: tint.bg,
                  borderColor: 'transparent',
                  fontFamily: "'Notion Sans', Inter, Roboto, Arial, sans-serif",
                }}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span
                    className="inline-flex items-center rounded-md px-2 py-1 text-[11px] font-semibold uppercase tracking-[1px] leading-[1.40]"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.7)',
                      color: tint.accent,
                    }}
                  >
                    {type || 'Event'}
                  </span>
                  <span
                    className="text-[13px] font-medium leading-[1.40] whitespace-nowrap"
                    style={{ color: '#5d5b54' }}
                  >
                    {date}
                  </span>
                </div>

                <h4
                  className="text-[16px] font-semibold leading-[1.40] mb-3"
                  style={{ color: '#1a1a1a' }}
                >
                  {title}
                </h4>

                <div className="mt-auto flex flex-wrap items-center gap-3">
                  {time && (
                    <span className="inline-flex items-center gap-1 text-[13px]" style={{ color: '#5d5b54' }}>
                      <Clock size={13} style={{ color: tint.accent }} />
                      {time}
                    </span>
                  )}
                  {location && (
                    <span className="inline-flex items-center gap-1 text-[13px]" style={{ color: '#5d5b54' }}>
                      <MapPin size={13} style={{ color: tint.accent }} />
                      {location}
                    </span>
                  )}
                  {!time && !location && (
                    <span className="inline-flex items-center gap-1 text-[13px]" style={{ color: '#5d5b54' }}>
                      <Calendar size={13} style={{ color: tint.accent }} />
                      {date}
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
}
