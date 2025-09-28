import axios from "axios";
import { Diagnosis } from "../types";

const baseUrl = "http://localhost:3001/api/diagnoses";

export const getAllDiagnoses = async (): Promise<Diagnosis[]> => {
  const response = await axios.get<Diagnosis[]>(baseUrl);
  return response.data;
};
