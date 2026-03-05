import React, { useRef } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button,
  Typography, Box, Divider,
} from '@mui/material';
import { Print } from '@mui/icons-material';
import { QRCodeSVG } from 'qrcode.react';
import { Prescription } from '../../models';
import { buildPrescriptionQRPayload } from '../../utils/prescriptionQR';

interface PrescriptionQRDialogProps {
  open: boolean;
  onClose: () => void;
  prescription: Prescription | null;
}

const PrescriptionQRDialog: React.FC<PrescriptionQRDialogProps> = ({ open, onClose, prescription }) => {
  const printRef = useRef<HTMLDivElement>(null);

  if (!prescription) return null;

  const qrValue = buildPrescriptionQRPayload(prescription);

  const handlePrint = () => {
    const content = printRef.current;
    if (!content) return;
    const win = window.open('', '_blank');
    if (!win) return;
    win.document.write(`
      <html>
        <head>
          <title>Prescription QR - ${prescription.medication}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; text-align: center; }
            .details { text-align: left; margin: 20px auto; max-width: 400px; }
            .details p { margin: 4px 0; }
            .label { font-weight: bold; }
          </style>
        </head>
        <body>
          ${content.innerHTML}
          <script>window.print(); window.close();</script>
        </body>
      </html>
    `);
    win.document.close();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Prescription QR Code</DialogTitle>
      <DialogContent>
        <div ref={printRef}>
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 2 }}>
            <QRCodeSVG value={qrValue} size={200} />
          </Box>
          <Divider sx={{ my: 2 }} />
          <div className="details">
            <Typography variant="subtitle1" fontWeight={600}>{prescription.medication}</Typography>
            <Typography variant="body2" color="text.secondary">
              {prescription.dosage} &middot; {prescription.frequency}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              <strong>Pharmacy:</strong> {prescription.pharmacy}
            </Typography>
            <Typography variant="body2">
              <strong>Refills remaining:</strong> {prescription.refillsRemaining}
            </Typography>
            <Typography variant="body2">
              <strong>Valid:</strong> {prescription.startDate} to {prescription.endDate}
            </Typography>
            <Typography variant="body2">
              <strong>Rx ID:</strong> {prescription.id}
            </Typography>
          </div>
        </div>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
        <Button variant="contained" startIcon={<Print />} onClick={handlePrint}>
          Print
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default PrescriptionQRDialog;
