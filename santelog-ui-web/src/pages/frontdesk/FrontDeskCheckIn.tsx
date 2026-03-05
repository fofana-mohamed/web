import React, { useState, useEffect } from 'react';
import {
  Typography, Box, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Button, CircularProgress,
} from '@mui/material';
import { CheckIn, CheckInStatus, Appointment } from '../../models';
import { getTodaysCheckins, updateCheckinStatus } from '../../mocks/services/checkinService';
import { getTodaysAppointments } from '../../mocks/services/appointmentService';
import { getPatientById } from '../../mocks/services/patientService';
import { StatusChip, EmptyState } from '../../components/common';

interface CheckInRow extends CheckIn {
  patientName: string;
  appointmentTime: string;
  appointmentType: string;
  doctorId: string;
}

const statusFlow: CheckInStatus[] = ['waiting', 'checked-in', 'in-room', 'with-doctor', 'check-out', 'completed'];

const FrontDeskCheckIn: React.FC = () => {
  const [rows, setRows] = useState<CheckInRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getTodaysCheckins(), getTodaysAppointments()]).then(async ([cis, apts]) => {
      const aptMap = new Map<string, Appointment>();
      apts.forEach((a) => aptMap.set(a.id, a));

      const enriched: CheckInRow[] = [];
      for (const ci of cis) {
        const apt = aptMap.get(ci.appointmentId);
        const pat = await getPatientById(ci.patientId);
        enriched.push({
          ...ci,
          patientName: pat ? `${pat.firstName} ${pat.lastName}` : 'Unknown',
          appointmentTime: apt ? `${apt.time.start} - ${apt.time.end}` : '',
          appointmentType: apt?.type || '',
          doctorId: apt?.doctorId || '',
        });
      }
      setRows(enriched);
      setLoading(false);
    });
  }, []);

  const handleStatusChange = async (id: string, newStatus: CheckInStatus) => {
    const extras: Partial<CheckIn> = {};
    if (newStatus === 'checked-in') {
      extras.checkInTime = new Date().toISOString();
      extras.arrivalTime = extras.arrivalTime || new Date().toISOString();
    }
    await updateCheckinStatus(id, newStatus, extras);
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status: newStatus, ...extras } : r)));
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

  if (rows.length === 0) return <EmptyState message="No check-ins today" />;

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>Check-In Queue</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Patient</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Appointment</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Time</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Room</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => {
              const currentIdx = statusFlow.indexOf(row.status);
              const nextStatus = currentIdx < statusFlow.length - 1 ? statusFlow[currentIdx + 1] : null;
              return (
                <TableRow key={row.id}>
                  <TableCell sx={{ fontWeight: 600 }}>{row.patientName}</TableCell>
                  <TableCell>{row.appointmentType}</TableCell>
                  <TableCell>{row.appointmentTime}</TableCell>
                  <TableCell>{row.roomNumber || '—'}</TableCell>
                  <TableCell><StatusChip status={row.status} /></TableCell>
                  <TableCell>
                    {nextStatus && (
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => handleStatusChange(row.id, nextStatus)}
                      >
                        {nextStatus.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default FrontDeskCheckIn;
