import React, { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, MenuItem, Box,
} from '@mui/material';
import { CalendarEntry, CalendarEntryType, User } from '../../models';

const entryTypes: { value: CalendarEntryType; label: string }[] = [
  { value: 'block', label: 'Block' },
  { value: 'meeting', label: 'Meeting' },
  { value: 'personal', label: 'Personal' },
  { value: 'break', label: 'Break' },
];

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (entry: Omit<CalendarEntry, 'id'>) => void;
  providerId?: string;
  providers?: User[];
}

const NewCalendarEntryDialog: React.FC<Props> = ({ open, onClose, onSave, providerId, providers }) => {
  const [form, setForm] = useState({
    providerId: providerId || '',
    entryType: 'block' as CalendarEntryType,
    title: '',
    date: '',
    startTime: '09:00',
    endTime: '09:30',
    description: '',
  });

  const handleSave = () => {
    onSave({
      providerId: form.providerId,
      date: form.date,
      startTime: form.startTime,
      endTime: form.endTime,
      entryType: form.entryType,
      title: form.title,
      description: form.description || undefined,
    });
    setForm({ providerId: providerId || '', entryType: 'block', title: '', date: '', startTime: '09:00', endTime: '09:30', description: '' });
    onClose();
  };

  const canSave = form.providerId && form.title && form.date && form.startTime && form.endTime;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>New Calendar Entry</DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          {!providerId && providers && (
            <TextField
              select label="Provider" value={form.providerId}
              onChange={(e) => setForm({ ...form, providerId: e.target.value })}
            >
              {providers.map((p) => (
                <MenuItem key={p.id} value={p.id}>Dr. {p.firstName} {p.lastName}</MenuItem>
              ))}
            </TextField>
          )}
          <TextField
            select label="Entry Type" value={form.entryType}
            onChange={(e) => setForm({ ...form, entryType: e.target.value as CalendarEntryType })}
          >
            {entryTypes.map((t) => (
              <MenuItem key={t.value} value={t.value}>{t.label}</MenuItem>
            ))}
          </TextField>
          <TextField
            label="Title" value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <TextField
            label="Date" type="date" value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              label="Start Time" type="time" value={form.startTime} fullWidth
              onChange={(e) => setForm({ ...form, startTime: e.target.value })}
              slotProps={{ inputLabel: { shrink: true } }}
            />
            <TextField
              label="End Time" type="time" value={form.endTime} fullWidth
              onChange={(e) => setForm({ ...form, endTime: e.target.value })}
              slotProps={{ inputLabel: { shrink: true } }}
            />
          </Box>
          <TextField
            label="Description (optional)" value={form.description} multiline rows={2}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave} disabled={!canSave}>Save</Button>
      </DialogActions>
    </Dialog>
  );
};

export default NewCalendarEntryDialog;
