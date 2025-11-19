export interface HealthStatus {
  status: "ok" | "error";
  device: "cpu" | "cuda" | "unknown";
}

export interface Face {
  bbox: [number, number, number, number];
  identity: string | null;
  confidence: number;
  is_intruder: boolean;
}

export interface InferenceResult {
  faces: Face[];
}

export interface Analysis {
  id: string;
  timestamp: number;
  fileName: string;
  fileSize: number;
  file: File;
  result: InferenceResult;
  originalImageSize: { width: number, height: number };
}
