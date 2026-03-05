export interface SOAPNote {
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
}

export interface ClinicalNote {
  id: string;
  patientId: string;
  doctorId: string;
  appointmentId?: string;
  date: string;
  type: 'soap' | 'progress' | 'procedure';
  title: string;
  content: SOAPNote;
  signed: boolean;
}
