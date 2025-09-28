// patientRouter.ts
import express from "express";
import { patients } from "../data/patients"; // your patient data
import { Patient } from "../types";

const router = express.Router();

// GET /api/patients/:id
router.get("/:id", (req, res) => {
  const id = req.params.id;
  const patient: Patient | undefined = patients.find(p => p.id === id);

  if (!patient) {
    return res.status(404).json({ error: "Patient not found" });
  }

  res.json(patient);
});

export default router;
