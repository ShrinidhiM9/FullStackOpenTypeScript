import axios from "axios";
import { DiaryEntry } from "../types";

const baseUrl = "http://localhost:3001/api/diaries"; // adjust URL to your backend

export const getAllDiaries = async (): Promise<DiaryEntry[]> => {
  const response = await axios.get<DiaryEntry[]>(baseUrl);
  return response.data;
};

export const createDiary = async (newDiary: Omit<DiaryEntry, "id">): Promise<DiaryEntry> => {
  const response = await axios.post<DiaryEntry>(baseUrl, newDiary);
  return response.data;
};
