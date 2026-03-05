import React, { useState, useEffect } from 'react';
import {
  Typography, Box, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Button, CircularProgress,
} from '@mui/material';
import { QrCode2 } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { Prescription } from '../../models';
import { getPrescriptionsByPatient, requestRefill } from '../../mocks/services/prescriptionService';
import { getPatientByUserId } from '../../mocks/services/patientService';
import { StatusChip, EmptyState, PrescriptionQRDialog } from '../../components/common';

const PatientPrescriptions: React.FC = () => {
  const { user } = useAuth();
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [qrRx, setQrRx] = useState<Prescription | null>(null);

  useEffect(() => {
    if (!user) return;
    getPatientByUserId(user.id).then((pat) => {
      if (!pat) { setLoading(false); return; }
      getPrescriptionsByPatient(pat.id).then((rxs) => {
        setPrescriptions(rxs);
        setLoading(false);
      });
    });
  }, [user]);

  const handleRefill = async (id: string) => {
    const updated = await requestRefill(id);
    setPrescriptions((prev) => prev.map((rx) => (rx.id === id ? updated : rx)));
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

  if (prescriptions.length === 0) return <EmptyState message="No prescriptions found" />;

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>Prescriptions</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Medication</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Dosage</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Frequency</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Refills</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Pharmacy</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {prescriptions.map((rx) => (
              <TableRow key={rx.id}>
                <TableCell>
                  <Typography fontWeight={600}>{rx.medication}</Typography>
                  <Typography variant="caption" color="text.secondary">{rx.instructions}</Typography>
                </TableCell>
                <TableCell>{rx.dosage}</TableCell>
                <TableCell>{rx.frequency}</TableCell>
                <TableCell><StatusChip status={rx.status} /></TableCell>
                <TableCell>{rx.refillsRemaining}</TableCell>
                <TableCell>{rx.pharmacy}</TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    {(rx.status === 'active' || rx.status === 'refill-approved') && (
                      <Button size="small" variant="outlined" startIcon={<QrCode2 />} onClick={() => setQrRx(rx)}>
                        QR Code
                      </Button>
                    )}
                    {rx.status === 'active' && rx.refillsRemaining > 0 && (
                      <Button size="small" variant="outlined" onClick={() => handleRefill(rx.id)}>
                        Request Refill
                      </Button>
                    )}
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <PrescriptionQRDialog open={!!qrRx} onClose={() => setQrRx(null)} prescription={qrRx} />
    </Box>
  );
};

export default PatientPrescriptions;
