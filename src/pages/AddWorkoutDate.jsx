import { useEffect, useState } from "react";
import { getAllUsers } from "../api/users";
import { getAllExercises } from "../api/exercises";
import { createWorkoutDate } from "../api/dates";

export default function AddWorkoutDate() {
  const [users, setUsers] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [form, setForm] = useState({
    userId: "",
    exerciseId: "",
    date: "",
  });

  useEffect(() => {
    getAllUsers().then(setUsers);
    getAllExercises().then(setExercises);
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    await createWorkoutDate(form);
    alert("Workout added");
  };

  return (
    <div className="card p-4">
      <h4>Add Workout Date</h4>
      <form onSubmit={submit}>
        <select className="form-select mb-2"
          onChange={(e) => setForm({ ...form, userId: e.target.value })}>
          <option>Select User</option>
          {users.map(u => (
            <option key={u.id} value={u.id}>
              {u.firstName} {u.lastName}
            </option>
          ))}
        </select>

        <select className="form-select mb-2"
          onChange={(e) => setForm({ ...form, exerciseId: e.target.value })}>
          <option>Select Exercise</option>
          {exercises.map(ex => (
            <option key={ex.id} value={ex.id}>{ex.name}</option>
          ))}
        </select>

        <input type="date" className="form-control mb-3"
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <button className="btn btn-success">Add Workout</button>
      </form>
    </div>
  );
}
