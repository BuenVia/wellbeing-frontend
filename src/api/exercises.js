import API_BASE_URL from "../config";

export const getAllExercises = async () => {
  const res = await fetch(`${API_BASE_URL}/exercise/all`);
  return res.json();
};

export const createExercise = async (exercise) => {
  const res = await fetch(`${API_BASE_URL}/exercise/new`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(exercise),
  });
  return res.json();
};

export const updateExercise = async (id, exercise) => {
  const res = await fetch(`${API_BASE_URL}/exercise/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(exercise),
  });
  return res.json();
};

export const deleteExercise = async (id) => {
  return fetch(`${API_BASE_URL}/exercise/delete/${id}`, {
    method: "DELETE",
  });
};
