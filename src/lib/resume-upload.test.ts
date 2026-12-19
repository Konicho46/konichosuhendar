import assert from "node:assert/strict";
import { validateResumePdf } from "./resume-upload";

const validPdf = new File(["%PDF-1.7\nresume"], "resume.pdf", { type: "application/pdf" });
await validateResumePdf(validPdf);

const wrongExtension = new File(["%PDF-1.7"], "resume.png", { type: "application/pdf" });
await assert.rejects(() => validateResumePdf(wrongExtension), /Choose a PDF file/);

const invalidContent = new File(["not a PDF"], "resume.pdf", { type: "application/pdf" });
await assert.rejects(() => validateResumePdf(invalidContent), /valid PDF/);

console.log("Resume PDF validation checks passed");