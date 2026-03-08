import React from 'react';
import { Box, Typography, Paper, Tooltip } from '@mui/material';
import { CalendarEntry, CalendarEntryType } from '../../models';

const HOURS_START = 7;
const HOURS_END = 19;
const TOTAL_MINUTES = (HOURS_END - HOURS_START) * 60;
const ROW_HEIGHT = 48;

const entryColors: Record<CalendarEntryType, { bg: string; border: string }> = {
  appointment: { bg: '#E3F2FD', border: '#1565C0' },
  block: { bg: '#EFEBE9', border: '#795548' },
  meeting: { bg: '#FFF3E0', border: '#E65100' },
  personal: { bg: '#E8F5E9', border: '#2E7D32' },
  break: { bg: '#F5F5F5', border: '#9E9E9E' },
};

const entryLabels: Record<CalendarEntryType, string> = {
  appointment: 'Appointment',
  block: 'Block',
  meeting: 'Meeting',
  personal: 'Personal',
  break: 'Break',
};

function parseMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

function getWeekDays(weekStart: string): { label: string; date: string }[] {
  const start = new Date(weekStart + 'T00:00:00');
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    const iso = d.toISOString().split('T')[0];
    const label = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    return { label, date: iso };
  });
}

interface Props {
  entries: CalendarEntry[];
  weekStartDate: string;
  onEntryClick?: (entry: CalendarEntry) => void;
}

const WeeklyCalendarView: React.FC<Props> = ({ entries, weekStartDate, onEntryClick }) => {
  const days = getWeekDays(weekStartDate);
  const hours = Array.from({ length: HOURS_END - HOURS_START }, (_, i) => HOURS_START + i);

  return (
    <Paper sx={{ overflow: 'auto' }}>
      <Box sx={{ display: 'flex', minWidth: 900 }}>
        {/* Time gutter */}
        <Box sx={{ width: 60, flexShrink: 0, borderRight: 1, borderColor: 'divider' }}>
          <Box sx={{ height: 40, borderBottom: 1, borderColor: 'divider' }} />
          {hours.map((h) => (
            <Box key={h} sx={{ height: ROW_HEIGHT, display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-end', pr: 1 }}>
              <Typography variant="caption" color="text.secondary">
                {h === 12 ? '12 PM' : h > 12 ? `${h - 12} PM` : `${h} AM`}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Day columns */}
        {days.map((day) => {
          const dayEntries = entries.filter((e) => e.date === day.date);
          return (
            <Box key={day.date} sx={{ flex: 1, minWidth: 110, borderRight: 1, borderColor: 'divider', position: 'relative' }}>
              {/* Day header */}
              <Box sx={{ height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: 1, borderColor: 'divider', bgcolor: day.date === '2026-03-02' ? 'primary.50' : undefined }}>
                <Typography variant="caption" fontWeight={600}>{day.label}</Typography>
              </Box>

              {/* Hour grid */}
              <Box sx={{ position: 'relative', height: ROW_HEIGHT * hours.length }}>
                {hours.map((h) => (
                  <Box key={h} sx={{ height: ROW_HEIGHT, borderBottom: 1, borderColor: 'divider' }} />
                ))}

                {/* Entries */}
                {dayEntries.map((entry) => {
                  const startMin = parseMinutes(entry.startTime) - HOURS_START * 60;
                  const endMin = parseMinutes(entry.endTime) - HOURS_START * 60;
                  const top = (startMin / 60) * ROW_HEIGHT;
                  const height = ((endMin - startMin) / 60) * ROW_HEIGHT;
                  const color = entryColors[entry.entryType] || entryColors.block;

                  if (top < 0 || height <= 0) return null;

                  return (
                    <Tooltip key={entry.id} title={`${entry.startTime} - ${entry.endTime} | ${entryLabels[entry.entryType]}`} arrow>
                      <Box
                        onClick={() => onEntryClick?.(entry)}
                        sx={{
                          position: 'absolute',
                          top,
                          left: 2,
                          right: 2,
                          height: Math.max(height - 2, 16),
                          bgcolor: color.bg,
                          borderLeft: `3px solid ${color.border}`,
                          borderRadius: 1,
                          px: 0.5,
                          py: 0.25,
                          overflow: 'hidden',
                          cursor: onEntryClick ? 'pointer' : 'default',
                          '&:hover': onEntryClick ? { opacity: 0.85 } : undefined,
                        }}
                      >
                        <Typography variant="caption" fontWeight={600} noWrap sx={{ fontSize: '0.7rem', display: 'block' }}>
                          {entry.title}
                        </Typography>
                        {height > 28 && (
                          <Typography variant="caption" color="text.secondary" noWrap sx={{ fontSize: '0.65rem', display: 'block' }}>
                            {entry.startTime} - {entry.endTime}
                          </Typography>
                        )}
                      </Box>
                    </Tooltip>
                  );
                })}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Paper>
  );
};

export default WeeklyCalendarView;
