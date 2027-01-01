export async function readApiJson<T>(
  res: Response,
  fallbackError: string
): Promise<T> {
  const raw = await res.text();
  let parsed: unknown = null;

  if (raw.trim()) {
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = null;
    }
  }

  if (!res.ok) {
    if (
      parsed &&
      typeof parsed === "object" &&
      "error" in parsed &&
      typeof (parsed as { error?: unknown }).error === "string"
    ) {
      throw new Error((parsed as { error: string }).error);
    }

    if (res.status === 504) {
      throw new Error(
        "The request took too long to finish and timed out. Please try again."
      );
    }
    if (res.status === 404) {
      throw new Error(
        "The gifting API endpoint could not be found on the server. Please verify your deployment."
      );
    }
    if (res.status >= 500) {
      throw new Error(
        "The gifting service hit a temporary server error. Please try again in a moment."
      );
    }
    throw new Error(fallbackError);
  }

  if (parsed === null || typeof parsed !== "object") {
    throw new Error(
      "Received an unexpected response from the server. Please try again."
    );
  }

  return parsed as T;
}
