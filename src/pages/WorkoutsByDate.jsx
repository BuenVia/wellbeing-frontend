import { useEffect, useState } from "react";
import { getAllUsers, getUserWorkoutsByDate } from "../api/users";

export default function WorkoutsByDate() {
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [workouts, setWorkouts] = useState([]);

  // Load users on mount
  useEffect(() => {
    getAllUsers().then(setUsers);
  }, []);

  // Fetch workouts whenever selected user changes
  useEffect(() => {
    if (!selectedUserId) return;

    getUserWorkoutsByDate(selectedUserId).then(setWorkouts);
  }, [selectedUserId]);

  return (
    <>
      <h3 className="mb-3">Planned Workouts</h3>

      {/* User Selector */}
      <div className="mb-4">
        <label className="form-label">Select User</label>
        <select
          className="form-select"
          value={selectedUserId}
          onChange={(e) => setSelectedUserId(e.target.value)}
        >
          <option value="">-- Choose a user --</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.firstName} {user.lastName}
            </option>
          ))}
        </select>
      </div>

      {/* Workouts */}
      {selectedUserId && workouts.length === 0 && (
        <div className="alert alert-info">
          No workouts planned for this user.
        </div>
      )}

      {workouts.map((day) => (
        <div className="card mb-3" key={day.date}>
          <div className="card-header fw-bold">
            {day.date}
          </div>
          <ul className="list-group list-group-flush">
            {day.exercises.map((item) => (
              <li
                className="list-group-item"
                key={item.dateTracking.id}
              >
                <strong>{item.exercise.name}</strong>{" "}
                <span className="badge bg-secondary ms-2">
                  {item.exercise.type}
                </span>
                <div className="text-muted">
                  {item.exercise.description}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
