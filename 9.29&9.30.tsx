import React, { useState } from "react";
import { Entry, HealthCheckEntry, HospitalEntry, OccupationalHealthcareEntry, Diagnosis } from "../types";
import { TextField, Button, MenuItem, FormControl, InputLabel, Select, Checkbox, ListItemText, OutlinedInput } from "@mui/material";
import axios from "axios";

interface Props {
  patientId: string;
  diagnoses: Diagnosis[];
  onEntryAdded: (entry: Entry) => void;
}

const entryTypes = ["HealthCheck", "Hospital", "OccupationalHealthcare"] as const;

const AddEntryForm: React.FC<Props> = ({ patientId, diagnoses, onEntryAdded }) => {
  const [entryType, setEntryType] = useState<typeof entryTypes[number]>("HealthCheck");
  const [formValues, setFormValues] = useState<any>({
    date: "",
    description: "",
    specialist: "",
    healthCheckRating: 0,
    dischargeDate: "",
    dischargeCriteria: "",
    employerName: "",
    sickLeaveStart: "",
    sickLeaveEnd: "",
    diagnosisCodes: [] as string[],
  });
  const [error, setError] = useState<string | null>(null);

  const handleChange = (field: string, value: any) => {
    setFormValues({ ...formValues, [field]: value });
  };

  const handleSubmit = async () => {
    try {
      let newEntry: Entry;

      switch (entryType) {
        case "HealthCheck":
          newEntry = {
            type: "HealthCheck",
            date: formValues.date,
            description: formValues.description,
            specialist: formValues.specialist,
            healthCheckRating: Number(formValues.healthCheckRating),
            diagnosisCodes: formValues.diagnosisCodes,
          } as HealthCheckEntry;
          break;

        case "Hospital":
          newEntry = {
            type: "Hospital",
            date: formValues.date,
            description: formValues.description,
            specialist: formValues.specialist,
            discharge: {
              date: formValues.dischargeDate,
              criteria: formValues.dischargeCriteria,
            },
            diagnosisCodes: formValues.diagnosisCodes,
          } as HospitalEntry;
          break;

        case "OccupationalHealthcare":
          newEntry = {
            type: "OccupationalHealthcare",
            date: formValues.date,
            description: formValues.description,
            specialist: formValues.specialist,
            employerName: formValues.employerName,
            sickLeave: formValues.sickLeaveStart && formValues.sickLeaveEnd ? {
              startDate: formValues.sickLeaveStart,
              endDate: formValues.sickLeaveEnd,
            } : undefined,
            diagnosisCodes: formValues.diagnosisCodes,
          } as OccupationalHealthcareEntry;
          break;

        default:
          throw new Error("Invalid entry type");
      }

      const response = await axios.post<Entry>(
        `http://localhost:3001/api/patients/${patientId}/entries`,
        newEntry
      );

      onEntryAdded(response.data);
      setError(null);
      setFormValues({
        date: "",
        description: "",
        specialist: "",
        healthCheckRating: 0,
        dischargeDate: "",
        dischargeCriteria: "",
        employerName: "",
        sickLeaveStart: "",
        sickLeaveEnd: "",
        diagnosisCodes: [],
      });
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to add entry.");
    }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h4>Add New Entry</h4>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <FormControl fullWidth style={{ marginBottom: "10px" }}>
        <InputLabel>Entry Type</InputLabel>
        <Select value={entryType} onChange={e => setEntryType(e.target.value as any)}>
          {entryTypes.map(type => <MenuItem key={type} value={type}>{type}</MenuItem>)}
        </Select>
      </FormControl>

      <TextField
        label="Date"
        type="date"
        value={formValues.date}
        onChange={e => handleChange("date", e.target.value)}
        InputLabelProps={{ shrink: true }}
        fullWidth
        style={{ marginBottom: "10px" }}
      />
      <TextField
        label="Description"
        value={formValues.description}
        onChange={e => handleChange("description", e.target.value)}
        fullWidth
        style={{ marginBottom: "10px" }}
      />
      <TextField
        label="Specialist"
        value={formValues.specialist}
        onChange={e => handleChange("specialist", e.target.value)}
        fullWidth
        style={{ marginBottom: "10px" }}
      />

      {entryType === "HealthCheck" && (
        <TextField
          label="Health Check Rating"
          type="number"
          value={formValues.healthCheckRating}
          onChange={e => handleChange("healthCheckRating", e.target.value)}
          fullWidth
          style={{ marginBottom: "10px" }}
          inputProps={{ min: 0, max: 3 }}
        />
      )}

      {entryType === "Hospital" && (
        <>
          <TextField
            label="Discharge Date"
            type="date"
            value={formValues.dischargeDate}
            onChange={e => handleChange("dischargeDate", e.target.value)}
            InputLabelProps={{ shrink: true }}
            fullWidth
            style={{ marginBottom: "10px" }}
          />
          <TextField
            label="Discharge Criteria"
            value={formValues.dischargeCriteria}
            onChange={e => handleChange("dischargeCriteria", e.target.value)}
            fullWidth
            style={{ marginBottom: "10px" }}
          />
        </>
      )}

      {entryType === "OccupationalHealthcare" && (
        <>
          <TextField
            label="Employer Name"
            value={formValues.employerName}
            onChange={e => handleChange("employerName", e.target.value)}
            fullWidth
            style={{ marginBottom: "10px" }}
          />
          <TextField
            label="Sick Leave Start"
            type="date"
            value={formValues.sickLeaveStart}
            onChange={e => handleChange("sickLeaveStart", e.target.value)}
            InputLabelProps={{ shrink: true }}
            fullWidth
            style={{ marginBottom: "10px" }}
          />
          <TextField
            label="Sick Leave End"
            type="date"
            value={formValues.sickLeaveEnd}
            onChange={e => handleChange("sickLeaveEnd", e.target.value)}
            InputLabelProps={{ shrink: true }}
            fullWidth
            style={{ marginBottom: "10px" }}
          />
        </>
      )}

      <FormControl fullWidth style={{ marginBottom: "10px" }}>
        <InputLabel>Diagnosis Codes</InputLabel>
        <Select
          multiple
          value={formValues.diagnosisCodes}
          onChange={e => handleChange("diagnosisCodes", e.target.value)}
          input={<OutlinedInput label="Diagnosis Codes" />}
          renderValue={(selected) => (selected as string[]).join(", ")}
        >
          {diagnoses.map(d => (
            <MenuItem key={d.code} value={d.code}>
              <Checkbox checked={formValues.diagnosisCodes.includes(d.code)} />
              <ListItemText primary={`${d.code} — ${d.name}`} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <Button variant="contained" color="primary" onClick={handleSubmit}>
        Add Entry
      </Button>
    </div>
  );
};

export default AddEntryForm;
