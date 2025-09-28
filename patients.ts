// src/services/patients.ts
import axios from "axios";
import { Patient } from "../types";

const baseUrl = "http://localhost:3001/api/patients";

export const getPatient = async (id: string): Promise<Patient> => {
  const response = await axios.get<Patient>(`${baseUrl}/${id}`);
  return response.data;
};
