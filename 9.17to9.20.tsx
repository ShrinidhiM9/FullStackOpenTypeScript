// src/App.tsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { DiaryEntry } from "./types";

// Backend API URL
const baseUrl = "http://localhost:3001/api/diaries"; // change if needed

const App: React.FC = () => {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [newDiary, setNewDiary] = useState<Omit<DiaryEntry, "id">>({
    date: "",
    weather: "sunny",
    visibility: "great",
    comment: "",
  });

  // Fetch diaries from backend
  useEffect(() => {
    const fetchDiaries = async () => {
      try {
        const response = await axios.get<DiaryEntry[]>(baseUrl);
        setDiaries(response.data);
      } catch (error) {
        console.error("Failed to fetch diaries:", error);
      }
    };
    fetchDiaries();
  }, []);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post<DiaryEntry>(baseUrl, newDiary);
      setDiaries([...diaries, response.data]);
      setNewDiary({ date: "", weather: "sunny", visibility: "great", comment: "" });
      setErrorMessage(null);
    } catch (error: any) {
      if (axios.isAxiosError(error) && error.response) {
        setErrorMessage(error.response.data.error || "Failed to add diary");
      } else {
        setErrorMessage("An unknown error occurred");
      }
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1>Flight Diaries</h1>

      {/* Error Message */}
      {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}

      {/* New Diary Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px", border: "1px solid gray", padding: "10px", borderRadius: "5px" }}>
        <div>
          <label>
            Date:{" "}
            <input
              type="date"
              value={newDiary.date}
              onChange={(e) => setNewDiary({ ...newDiary, date: e.target.value })}
              required
            />
          </label>
        </div>

        <div>
          Weather:{" "}
          {["sunny", "rainy", "cloudy", "stormy", "windy"].map((w) => (
            <label key={w} style={{ marginRight: "10px" }}>
              <input
                type="radio"
                name="weather"
                value={w}
                checked={newDiary.weather === w}
                onChange={() => setNewDiary({ ...newDiary, weather: w as DiaryEntry["weather"] })}
              />
              {w}
            </label>
          ))}
        </div>

        <div>
          Visibility:{" "}
          {["great", "good", "ok", "poor"].map((v) => (
            <label key={v} style={{ marginRight: "10px" }}>
              <input
                type="radio"
                name="visibility"
                value={v}
                checked={newDiary.visibility === v}
                onChange={() => setNewDiary({ ...newDiary, visibility: v as DiaryEntry["visibility"] })}
              />
              {v}
            </label>
          ))}
        </div>

        <div>
          Comment:{" "}
          <input
            type="text"
            value={newDiary.comment}
            onChange={(e) => setNewDiary({ ...newDiary, comment: e.target.value })}
          />
        </div>

        <button type="submit" style={{ marginTop: "10px" }}>
          Add Diary
        </button>
      </form>

      {/* Display Diaries */}
      {diaries.map((diary) => (
        <div
          key={diary.id}
          style={{ border: "1px solid black", marginBottom: "10px", padding: "10px", borderRadius: "5px" }}
        >
          <p>
            <strong>Date:</strong> {diary.date}
          </p>
          <p>
            <strong>Weather:</strong> {diary.weather}
          </p>
          <p>
            <strong>Visibility:</strong> {diary.visibility}
          </p>
          {diary.comment && (
            <p>
              <strong>Comment:</strong> {diary.comment}
            </p>
          )}
        </div>
      ))}
    </div>
  );
};

export default App;
