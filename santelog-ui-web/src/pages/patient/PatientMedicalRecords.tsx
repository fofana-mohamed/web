import React, { useState, useEffect } from 'react';
import {
  Typography, Box, Accordion, AccordionSummary, AccordionDetails,
  Table, TableBody, TableCell, TableRow, CircularProgress, Chip,
} from '@mui/material';
import { ExpandMore } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { MedicalRecord, RecordCategory } from '../../models';
import { getRecordsByPatient } from '../../mocks/services/medicalRecordService';
import { getPatientByUserId } from '../../mocks/services/patientService';
import { EmptyState } from '../../components/common';

const categoryLabels: Record<RecordCategory, string> = {
  'lab-results': 'Lab Results',
  imaging: 'Imaging',
  immunizations: 'Immunizations',
  allergies: 'Allergies',
  vitals: 'Vitals',
  procedures: 'Procedures',
};

const PatientMedicalRecords: React.FC = () => {
  const { user } = useAuth();
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    getPatientByUserId(user.id).then((pat) => {
      if (!pat) { setLoading(false); return; }
      getRecordsByPatient(pat.id).then((r) => {
        setRecords(r);
        setLoading(false);
      });
    });
  }, [user]);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

  const categories = Object.keys(categoryLabels) as RecordCategory[];
  const grouped = categories.map((cat) => ({
    category: cat,
    label: categoryLabels[cat],
    items: records.filter((r) => r.category === cat).sort((a, b) => b.date.localeCompare(a.date)),
  })).filter((g) => g.items.length > 0);

  if (grouped.length === 0) return <EmptyState message="No medical records found" />;

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>Medical Records</Typography>
      {grouped.map((group) => (
        <Accordion key={group.category} defaultExpanded={group.category === 'lab-results'}>
          <AccordionSummary expandIcon={<ExpandMore />}>
            <Typography variant="h6">
              {group.label} <Chip label={group.items.length} size="small" sx={{ ml: 1 }} />
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            {group.items.map((rec) => (
              <Box key={rec.id} sx={{ mb: 3, p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="subtitle1" fontWeight={600}>{rec.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{rec.date}</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {rec.provider} &middot; {rec.summary}
                </Typography>
                <Table size="small">
                  <TableBody>
                    {Object.entries(rec.details).map(([key, val]) => (
                      <TableRow key={key}>
                        <TableCell sx={{ fontWeight: 600, border: 0, py: 0.5, pl: 0, width: '40%' }}>{key}</TableCell>
                        <TableCell sx={{ border: 0, py: 0.5 }}>{val}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Box>
            ))}
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default PatientMedicalRecords;
