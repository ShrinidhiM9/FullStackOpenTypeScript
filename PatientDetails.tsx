import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Patient, Gender, Entry, Diagnosis, HealthCheckEntry, HospitalEntry, OccupationalHealthcareEntry } from "../types";
import { Male, Female, Transgender, LocalHospital, Work, Favorite } from "@mui/icons-material";
import { Typography, Box, Paper, List, ListItem, TextField, Button, MenuItem, Select, FormControl, InputLabel } from "@mui/material";

const PatientDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
  const [newEntry, setNewEntry] = useState<Partial<HealthCheckEntry>>({
    type: "HealthCheck",
    date: "",
    description: "",
    specialist: "",
    healthCheckRating: 0
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const response = await axios.get<Patient>(`http://localhost:3001/api/patients/${id}`);
        setPatient(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchPatient();
  }, [id]);

  useEffect(() => {
    const fetchDiagnoses = async () => {
      try {
        const response = await axios.get<Diagnosis[]>(`http://localhost:3001/api/diagnoses`);
        setDiagnoses(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchDiagnoses();
  }, []);

  if (!patient) return <p>Loading...</p>;

  const getDiagnosisName = (code: string) => diagnoses.find(d => d.code === code)?.name || "";

  const GenderIcon = () => {
    switch (patient.gender) {
      case Gender.Male:
        return <Male />;
      case Gender.Female:
        return <Female />;
      case Gender.Other:
        return <Transgender />;
      default:
        return null;
    }
  };

  const EntryDetails: React.FC<{ entry: Entry }> = ({ entry }) => {
    switch (entry.type) {
      case "HealthCheck":
        return (
          <Paper style={{ padding: "10px", marginBottom: "10px" }}>
            <Typography><strong>{entry.date}</strong> <Favorite /></Typography>
            <Typography>{entry.description}</Typography>
            <Typography>Health Rating: {entry.healthCheckRating}</Typography>
            {entry.diagnosisCodes && (
              <List>
                {entry.diagnosisCodes.map(code => (
                  <ListItem key={code}>{code} {getDiagnosisName(code)}</ListItem>
                ))}
              </List>
            )}
          </Paper>
        );
      case "Hospital":
        const hospitalEntry = entry as HospitalEntry;
        return (
          <Paper style={{ padding: "10px", marginBottom: "10px" }}>
            <Typography><strong>{hospitalEntry.date}</strong> <LocalHospital /></Typography>
            <Typography>{hospitalEntry.description}</Typography>
            <Typography>Discharge: {hospitalEntry.discharge.date} ({hospitalEntry.discharge.criteria})</Typography>
            {hospitalEntry.diagnosisCodes && (
              <List>
                {hospitalEntry.diagnosisCodes.map(code => (
                  <ListItem key={code}>{code} {getDiagnosisName(code)}</ListItem>
                ))}
              </List>
            )}
          </Paper>
        );
      case "OccupationalHealthcare":
        const occEntry = entry as OccupationalHealthcareEntry;
        return (
          <Paper style={{ padding: "10px", marginBottom: "10px" }}>
            <Typography><strong>{occEntry.date}</strong> <Work /></Typography>
            <Typography>{occEntry.description}</Typography>
            <Typography>Employer: {occEntry.employerName}</Typography>
            {occEntry.sickLeave && <Typography>Sick leave: {occEntry.sickLeave.startDate} — {occEntry.sickLeave.endDate}</Typography>}
            {occEntry.diagnosisCodes && (
              <List>
                {occEntry.diagnosisCodes.map(code => (
                  <ListItem key={code}>{code} {getDiagnosisName(code)}</ListItem>
                ))}
              </List>
            )}
          </Paper>
        );
      default:
        return null;
    }
  };

  const handleAddEntry = async () => {
    if (!newEntry.date || !newEntry.description || !newEntry.specialist) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      const response = await axios.post<HealthCheckEntry>(
        `http://localhost:3001/api/patients/${patient.id}/entries`,
        newEntry
      );
      setPatient({ ...patient, entries: [...patient.entries, response.data] });
      setError(null);
      setNewEntry({ type: "HealthCheck", date: "", description: "", specialist: "", healthCheckRating: 0 });
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to add entry.");
    }
  };

  return (
    <Box style={{ padding: "20px" }}>
      <Typography variant="h4">
        {patient.name} <GenderIcon />
      </Typography>
      <Typography><strong>Date of Birth:</strong> {patient.dateOfBirth}</Typography>
      <Typography><strong>SSN:</strong> {patient.ssn}</Typography>
      <Typography><strong>Occupation:</strong> {patient.occupation}</Typography>

      <Typography variant="h5" style={{ marginTop: "20px" }}>Entries</Typography>
      {patient.entries.length === 0 ? (
        <Typography>No entries available.</Typography>
      ) : (
        patient.entries.map(entry => <EntryDetails key={entry.id} entry={entry} />)
      )}

      <Box style={{ marginTop: "30px" }}>
        <Typography variant="h5">Add HealthCheck Entry</Typography>
        {error && <Typography color="error">{error}</Typography>}
        <TextField
          label="Date"
          type="date"
          value={newEntry.date}
          onChange={e => setNewEntry({ ...newEntry, date: e.target.value })}
          InputLabelProps={{ shrink: true }}
          fullWidth
          style={{ marginBottom: "10px" }}
        />
        <TextField
          label="Description"
          value={newEntry.description}
          onChange={e => setNewEntry({ ...newEntry, description: e.target.value })}
          fullWidth
          style={{ marginBottom: "10px" }}
        />
        <TextField
          label="Specialist"
          value={newEntry.specialist}
          onChange={e => setNewEntry({ ...newEntry, specialist: e.target.value })}
          fullWidth
          style={{ marginBottom: "10px" }}
        />
        <FormControl fullWidth style={{ marginBottom: "10px" }}>
          <InputLabel>Health Check Rating</InputLabel>
          <Select
            value={newEntry.healthCheckRating}
            onChange={e => setNewEntry({ ...newEntry, healthCheckRating: Number(e.target.value) })}
          >
            <MenuItem value={0}>0</MenuItem>
            <MenuItem value={1}>1</MenuItem>
            <MenuItem value={2}>2</MenuItem>
            <MenuItem value={3}>3</MenuItem>
          </Select>
        </FormControl>
        <Button variant="contained" color="primary" onClick={handleAddEntry}>
          Add Entry
        </Button>
      </Box>
    </Box>
  );
};

export default PatientDetails;
