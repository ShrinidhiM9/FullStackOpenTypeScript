// src/services/patientService.ts
import patientsData from '../data/patients';
import { Patient, NewPatient, NonSensitivePatient } from '../types';

export const getPatients = (): Patient[] => patientsData;

export const getNonSensitivePatients = (): NonSensitivePatient[] =>
  patientsData.map(({ ssn, entries, ...rest }) => rest);

export const addPatient = (entry: NewPatient & { id: string }): Patient => {
  const newPatient: Patient = {
    id: entry.id,
    name: entry.name,
    dateOfBirth: entry.dateOfBirth,
    ssn: entry.ssn,
    gender: entry.gender,
    occupation: entry.occupation,
    entries: []
  };
  patientsData.push(newPatient);
  return newPatient;
};

const getPatientById = (id: string): Patient | undefined => {
  return patients.find(p => p.id === id);
};

export default {
  getPatientById
};