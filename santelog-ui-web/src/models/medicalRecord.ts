import { RecordCategory } from './common';

export interface MedicalRecord {
  id: string;
  patientId: string;
  category: RecordCategory;
  title: string;
  date: string;
  provider: string;
  summary: string;
  details: Record<string, string>;
  attachments?: string[];
}
