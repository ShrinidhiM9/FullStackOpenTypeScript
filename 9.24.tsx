import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Patient, Gender, Entry, Diagnosis, HealthCheckEntry, HospitalEntry, OccupationalHealthcareEntry } from "../types";
import { Male, Female, Transgender, LocalHospital, Work, Favorite } from "@mui/icons-material";
import { Typography, Box, Paper, List, ListItem } from "@mui/material";

const PatientDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);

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
    </Box>
  );
};

export default PatientDetails;
