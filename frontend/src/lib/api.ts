import type { HealthStatus, InferenceResult } from "@/types";

export const BACKEND_BASE_URL = "https://vanshtyagi1-night-surveillance-backend.hf.space";

/**
 * Checks the health of the backend API.
 * @returns A promise that resolves to the health status.
 * @throws An error if the network request fails or the server returns a non-200 status.
 */
export async function healthCheck(): Promise<HealthStatus> {
  const response = await fetch(`${BACKEND_BASE_URL}/health`);
  if (!response.ok) {
    throw new Error(`Health check failed: ${response.statusText}`);
  }
  const data = await response.json();
  return data as HealthStatus;
}

/**
 * Sends an image to the backend for inference.
 * @param file The image file to analyze.
 * @returns A promise that resolves to the inference result.
 * @throws An error if the network request fails, the server returns a non-200 status, or the response is not valid JSON.
 */
export async function runInference(file: File): Promise<InferenceResult> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${BACKEND_BASE_URL}/infer`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Inference request failed: ${response.statusText}`);
  }

  try {
    const data = await response.json();
    if (!('faces' in data)) {
        throw new Error("Invalid response format from server.");
    }
    return data as InferenceResult;
  } catch (error) {
    throw new Error("Failed to parse server response.");
  }
}
