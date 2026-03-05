import { ClinicalNote } from '../../models';
import { clinicalNotes } from '../data';

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export const getNotesByDoctor = async (doctorId: string): Promise<ClinicalNote[]> => {
  await delay();
  return clinicalNotes.filter((n) => n.doctorId === doctorId);
};

export const getNotesByPatient = async (patientId: string): Promise<ClinicalNote[]> => {
  await delay();
  return clinicalNotes.filter((n) => n.patientId === patientId);
};

export const createNote = async (note: Omit<ClinicalNote, 'id'>): Promise<ClinicalNote> => {
  await delay(500);
  const newNote: ClinicalNote = { ...note, id: `cn-${Date.now()}` };
  clinicalNotes.push(newNote);
  return newNote;
};

export const signNote = async (id: string): Promise<ClinicalNote> => {
  await delay();
  const note = clinicalNotes.find((n) => n.id === id);
  if (!note) throw new Error('Note not found');
  note.signed = true;
  return { ...note };
};
