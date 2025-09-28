// src/validators/patientValidator.ts
import { z } from 'zod';
import { Gender } from '../types';

// define schema for a new patient (request body)
export const newPatientSchema = z.object({
  name: z.string().min(1, { message: 'name is required' }),
  dateOfBirth: z
    .string()
    .refine((s) => !Number.isNaN(Date.parse(s)), { message: 'dateOfBirth must be a valid date string' }),
  ssn: z.string().min(1, { message: 'ssn is required' }),
  gender: z.enum([Gender.Male, Gender.Female, Gender.Other]),
  occupation: z.string().min(1, { message: 'occupation is required' })
});

// infer TypeScript type from schema
export type NewPatientInput = z.infer<typeof newPatientSchema>;
