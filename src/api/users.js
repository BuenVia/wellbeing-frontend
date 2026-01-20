import API_BASE_URL from "../config";

export const getAllUsers = async () => {
  const res = await fetch(`${API_BASE_URL}/user/all`);
  return res.json();
};

export const getUserWorkoutsByDate = async (userId) => {
  const res = await fetch(
    `${API_BASE_URL}/user/${userId}/exercises-by-date`
  );
  return res.json();
};
