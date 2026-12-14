import { cpSync, mkdirSync, rmSync } from "node:fs";

rmSync("vercel-output", { recursive: true, force: true });
mkdirSync("vercel-output", { recursive: true });

cpSync("frontend/dist", "vercel-output", { recursive: true });
cpSync("dist", "vercel-output/caregiver", { recursive: true });
cpSync("final-project-react-app-aliaa/dist", "vercel-output/patient", { recursive: true });

cpSync("doctor-dashboard/dist", "vercel-output/doctor", { recursive: true });

console.log("OncoCare unified build ready.");
