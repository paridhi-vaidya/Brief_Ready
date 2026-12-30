const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Check backend connection
export async function checkBackend() {
  const response = await fetch(`${API_URL}/health`);
  return response.json();
}

// Save a project brief
export async function saveBrief(brief) {
  const response = await fetch(`${API_URL}/briefs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(brief)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to save brief");
  }

  return data;
}

// Get all saved briefs
export async function getBriefs() {
  const response = await fetch(`${API_URL}/briefs`);

  if (!response.ok) {
    throw new Error("Failed to fetch briefs");
  }

  return response.json();
}

// Delete a saved project brief
export async function deleteBrief(id) {
  const response = await fetch(`${API_URL}/briefs/${id}`, {
    method: "DELETE"
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete brief");
  }

  return data;
}