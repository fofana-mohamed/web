import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, IconButton, Snackbar, Alert, ToggleButtonGroup, ToggleButton } from '@mui/material';
import { ChevronLeft, ChevronRight, Add } from '@mui/icons-material';
import { CalendarEntry, User } from '../../models';
import { getCalendarEntries, createCalendarEntry } from '../../services/calendarService';
import { getUsersByRole } from '../../services/userService';
import WeeklyCalendarView from '../../components/common/WeeklyCalendarView';
import NewCalendarEntryDialog from '../../components/common/NewCalendarEntryDialog';

function getMonday(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  return d.toISOString().split('T')[0];
}

function shiftWeek(monday: string, weeks: number): string {
  const d = new Date(monday + 'T00:00:00');
  d.setDate(d.getDate() + weeks * 7);
  return d.toISOString().split('T')[0];
}

function getSunday(monday: string): string {
  const d = new Date(monday + 'T00:00:00');
  d.setDate(d.getDate() + 6);
  return d.toISOString().split('T')[0];
}

const FrontDeskCalendar: React.FC = () => {
  const [doctors, setDoctors] = useState<User[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<string>('all');
  const [entries, setEntries] = useState<CalendarEntry[]>([]);
  const [weekStart, setWeekStart] = useState(getMonday('2026-03-02'));
  const [dialogOpen, setDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState('');

  useEffect(() => {
    getUsersByRole('doctor').then(setDoctors);
  }, []);

  const loadEntries = () => {
    const params: { startDate: string; endDate: string; providerId?: string } = {
      startDate: weekStart,
      endDate: getSunday(weekStart),
    };
    if (selectedDoctor !== 'all') params.providerId = selectedDoctor;
    getCalendarEntries(params).then(setEntries);
  };

  useEffect(loadEntries, [weekStart, selectedDoctor]);

  const handleSave = async (entry: Omit<CalendarEntry, 'id'>) => {
    await createCalendarEntry(entry);
    loadEntries();
    setSnackbar('Entry added');
  };

  const weekEnd = getSunday(weekStart);
  const formatRange = () => {
    const s = new Date(weekStart + 'T00:00:00');
    const e = new Date(weekEnd + 'T00:00:00');
    return `${s.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${e.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h5">Provider Calendars</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => setDialogOpen(true)}>
          New Entry
        </Button>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2, flexWrap: 'wrap', gap: 1 }}>
        <ToggleButtonGroup
          value={selectedDoctor}
          exclusive
          onChange={(_, v) => v && setSelectedDoctor(v)}
          size="small"
        >
          <ToggleButton value="all">All Providers</ToggleButton>
          {doctors.map((d) => (
            <ToggleButton key={d.id} value={d.id}>Dr. {d.lastName}</ToggleButton>
          ))}
        </ToggleButtonGroup>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton onClick={() => setWeekStart(shiftWeek(weekStart, -1))}><ChevronLeft /></IconButton>
          <Typography variant="subtitle1" fontWeight={600}>{formatRange()}</Typography>
          <IconButton onClick={() => setWeekStart(shiftWeek(weekStart, 1))}><ChevronRight /></IconButton>
        </Box>
      </Box>

      <WeeklyCalendarView entries={entries} weekStartDate={weekStart} />

      <NewCalendarEntryDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
        providers={doctors}
      />

      <Snackbar open={!!snackbar} autoHideDuration={3000} onClose={() => setSnackbar('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="success" onClose={() => setSnackbar('')}>{snackbar}</Alert>
      </Snackbar>
    </Box>
  );
};

export default FrontDeskCalendar;
