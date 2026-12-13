export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || "").trim());
export const isNonEmpty = (v) => String(v || "").trim().length > 0;

export const MAX_FILE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/png",
  "image/jpeg",
  "application/zip",
];

export function validateFile(file) {
  if (!file) return null;
  if (file.size > MAX_FILE_BYTES) return "File is too large (max 5 MB).";
  if (!ALLOWED_FILE_TYPES.includes(file.type)) return "Unsupported file type. Upload a PDF, DOC/DOCX, PNG, JPG or ZIP.";
  return null;
}

export function apiErrorMessage(err, fallback = "Something went wrong. Please try again.") {
  return (
    err?.response?.data?.message ||
    err?.response?.data?.errors?.[0]?.message ||
    err?.message ||
    fallback
  );
}
