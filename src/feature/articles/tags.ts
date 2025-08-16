const API_BASE_URL =
  (typeof window !== "undefined" ? "" : process.env.NEXT_PUBLIC_API_URL) ||
  "http://localhost:3000";

export async function getTags() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/tags`);
    if (!response.ok) {
      throw new Error("Failed to fetch tags");
    }
    const tags = await response.json();
    return tags;
  } catch (error) {
    console.error("Error fetching tags:", error);
    return null;
  }
}