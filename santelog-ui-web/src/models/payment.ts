import { PaymentStatus, PaymentType } from './common';

export interface Invoice {
  id: string;
  patientId: string;
  appointmentId: string;
  type: PaymentType;
  description: string;
  date: string;
  amount: number;
  status: PaymentStatus;
  paidDate?: string;
  paymentMethod?: string;
}
