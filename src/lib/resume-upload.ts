export async function validateResumePdf(file: Pick<File, "name" | "size" | "slice">) {
  if (!file.name.toLowerCase().endsWith(".pdf")) {
    throw new Error("Choose a PDF file to upload");
  }
  if (file.size < 5) {
    throw new Error("This PDF file is empty or invalid");
  }

  const signature = new TextDecoder().decode(await file.slice(0, 5).arrayBuffer());
  if (signature !== "%PDF-") {
    throw new Error("This file does not appear to be a valid PDF");
  }
}