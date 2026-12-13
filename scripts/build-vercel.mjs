import { cpSync, mkdirSync, rmSync } from "node:fs";

rmSync("vercel-output", { recursive: true, force: true });
mkdirSync("vercel-output", { recursive: true });

cpSync("frontend/dist", "vercel-output", { recursive: true });
cpSync("dist", "vercel-output/patient", { recursive: true });

console.log("OncoCare unified build ready.");
