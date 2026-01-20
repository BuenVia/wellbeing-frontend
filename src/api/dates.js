import API_BASE_URL from "../config";

export const createWorkoutDate = async (payload) => {
  const res = await fetch(`${API_BASE_URL}/date/new`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
};
