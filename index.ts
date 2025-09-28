// index.ts or app.ts
import express from "express";
import patientRouter from "./routes/patientRouter";

const app = express();
app.use(express.json());

app.use("/api/patients", patientRouter);

app.listen(3001, () => {
  console.log("Server running on port 3001");
});
