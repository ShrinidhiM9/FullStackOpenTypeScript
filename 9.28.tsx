// src/routes/patients.ts
import express from 'express';
import { v1 as uuid } from 'uuid';
import { getNonSensitivePatients, addPatient, getPatientById, addEntryToPatient } from '../services/patientService';
import { newPatientSchema, NewPatientInput } from '../validators/patientValidator';
import { Entry } from '../types';

const router = express.Router();

/* GET /api/patients -> non-sensitive list */
router.get('/', (_req, res) => {
  res.json(getNonSensitivePatients());
});

/* POST /api/patients -> add patient (validated with Zod) */
router.post('/', (req, res) => {
  // validate using Zod
  const parsed = newPatientSchema.safeParse(req.body);

  if (!parsed.success) {
    // collect error messages
    const errors = parsed.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`);
    return res.status(400).json({ error: 'malformatted parameters', details: errors });
  }

  const newPatientData: NewPatientInput = parsed.data;
  try {
    const patientWithId = { ...newPatientData, id: uuid() };
    const added = addPatient(patientWithId);
    return res.json(added);
  } catch (err) {
    let message = 'Something went wrong.';
    if (err instanceof Error) message = err.message;
    return res.status(500).json({ error: message });
  }
});

/* POST /api/patients/:id/entries -> add entry to a patient */
router.post('/:id/entries', (req, res) => {
  const patientId = req.params.id;
  const patient = getPatientById(patientId);

  if (!patient) {
    return res.status(404).json({ error: 'Patient not found' });
  }

  const newEntry: Entry = {
    ...req.body,
    id: uuid(), // assign unique id to the entry
  };

  try {
    const updatedPatient = addEntryToPatient(patientId, newEntry);
    return res.json(newEntry);
  } catch (err) {
    let message = 'Something went wrong.';
    if (err instanceof Error) message = err.message;
    return res.status(500).json({ error: message });
  }
});

export default router;
