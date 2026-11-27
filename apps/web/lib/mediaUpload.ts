export const ALLOWED_EVIDENCE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const MAX_EVIDENCE_FILE_BYTES = 5 * 1024 * 1024; // 5MB

export function normalizeEvidenceMimeType(type: string): string {
  const lower = (type || "").trim().toLowerCase();
  if (lower === "image/jpg" || lower === "image/pjpeg") {
    return "image/jpeg";
  }
  return lower;
}

export interface PresignedUrlResponse {
  uploadUrl: string;
  fileKey: string;
  publicUrl: string;
  expiresInSeconds: number;
  isMock?: boolean;
}

export interface ConfirmedMediaResponse {
  id: string;
  reportId: string;
  blurredUrl: string | null;
  createdAt: string;
}

export type EvidenceValidationResult =
  | { valid: true }
  | {
      valid: false;
      code: "EMPTY_FILE" | "UNSUPPORTED_TYPE" | "FILE_TOO_LARGE";
      message: string;
    };

export function validateEvidenceFile(file: File): EvidenceValidationResult {
  const normalizedType = normalizeEvidenceMimeType(file.type);
  if (!ALLOWED_EVIDENCE_MIME_TYPES.includes(normalizedType as (typeof ALLOWED_EVIDENCE_MIME_TYPES)[number])) {
    return {
      valid: false,
      code: "UNSUPPORTED_TYPE",
      message: "Unsupported image format. Please select a JPEG, PNG, or WebP photo.",
    };
  }

  if (!file.size || file.size <= 0) {
    return {
      valid: false,
      code: "EMPTY_FILE",
      message: "Selected image file is empty.",
    };
  }

  if (file.size > MAX_EVIDENCE_FILE_BYTES) {
    return {
      valid: false,
      code: "FILE_TOO_LARGE",
      message: "File size exceeds the 5MB maximum limit.",
    };
  }

  return { valid: true };
}

export async function compressImageToDataUrl(
  _file: File,
  _maxDimension = 1024,
  _maxBytes = 350 * 1024
): Promise<string> {
  return "";
}

export async function uploadReportEvidence(
  reportId: string,
  _file: File
): Promise<ConfirmedMediaResponse> {
  return {
    id: "",
    reportId,
    blurredUrl: null,
    createdAt: new Date().toISOString(),
  };
}
