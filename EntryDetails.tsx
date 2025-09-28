import React from "react";
import { Entry, HealthCheckEntry, HospitalEntry, OccupationalHealthcareEntry } from "../types";
import { Paper, Typography, List, ListItem } from "@mui/material";
import { Favorite, LocalHospital, Work } from "@mui/icons-material";

interface EntryDetailsProps {
  entry: Entry;
  getDiagnosisName?: (code: string) => string; // optional for showing diagnosis codes
}

const EntryDetails: React.FC<EntryDetailsProps> = ({ entry, getDiagnosisName }) => {
  switch (entry.type) {
    case "HealthCheck":
      const hc = entry as HealthCheckEntry;
      return (
        <Paper style={{ padding: "10px", marginBottom: "10px" }}>
          <Typography><strong>{hc.date}</strong> <Favorite /></Typography>
          <Typography>{hc.description}</Typography>
          <Typography>Health Rating: {hc.healthCheckRating}</Typography>
          {hc.diagnosisCodes && getDiagnosisName && (
            <List>
              {hc.diagnosisCodes.map(code => (
                <ListItem key={code}>{code} — {getDiagnosisName(code)}</ListItem>
              ))}
            </List>
          )}
        </Paper>
      );

    case "Hospital":
      const hospital = entry as HospitalEntry;
      return (
        <Paper style={{ padding: "10px", marginBottom: "10px" }}>
          <Typography><strong>{hospital.date}</strong> <LocalHospital /></Typography>
          <Typography>{hospital.description}</Typography>
          <Typography>Discharge: {hospital.discharge.date} ({hospital.discharge.criteria})</Typography>
          {hospital.diagnosisCodes && getDiagnosisName && (
            <List>
              {hospital.diagnosisCodes.map(code => (
                <ListItem key={code}>{code} — {getDiagnosisName(code)}</ListItem>
              ))}
            </List>
          )}
        </Paper>
      );

    case "OccupationalHealthcare":
      const occ = entry as OccupationalHealthcareEntry;
      return (
        <Paper style={{ padding: "10px", marginBottom: "10px" }}>
          <Typography><strong>{occ.date}</strong> <Work /></Typography>
          <Typography>{occ.description}</Typography>
          <Typography>Employer: {occ.employerName}</Typography>
          {occ.sickLeave && <Typography>Sick leave: {occ.sickLeave.startDate} — {occ.sickLeave.endDate}</Typography>}
          {occ.diagnosisCodes && getDiagnosisName && (
            <List>
              {occ.diagnosisCodes.map(code => (
                <ListItem key={code}>{code} — {getDiagnosisName(code)}</ListItem>
              ))}
            </List>
          )}
        </Paper>
      );

    default:
      return assertNever(entry);
  }
};

function assertNever(value: never): never {
  throw new Error(`Unhandled entry type: ${JSON.stringify(value)}`);
}

export default EntryDetails;
