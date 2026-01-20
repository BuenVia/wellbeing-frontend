import { useEffect, useState } from "react";
import {
  getAllExercises,
  createExercise,
  updateExercise,
  deleteExercise,
} from "../api/exercises";

export default function CreateExercise() {
  const [exercises, setExercises] = useState([]);
  const [selectedExerciseId, setSelectedExerciseId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    type: "",
  });

  const loadExercises = () => {
    getAllExercises().then(setExercises);
  };

  useEffect(() => {
    loadExercises();
  }, []);

  const resetForm = () => {
    setForm({ name: "", description: "", type: "" });
    setSelectedExerciseId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (selectedExerciseId) {
      await updateExercise(selectedExerciseId, form);
      alert("Exercise updated");
    } else {
      await createExercise(form);
      alert("Exercise created");
    }

    resetForm();
    loadExercises();
  };

  const handleEdit = (exercise) => {
    setSelectedExerciseId(exercise.id);
    setForm({
      name: exercise.name,
      description: exercise.description,
      type: exercise.type,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this exercise?")) {
      return;
    }

    await deleteExercise(id);
    alert("Exercise deleted");
    loadExercises();
    resetForm();
  };

  return (
    <div className="row">
      {/* Form */}
      <div className="col-md-5">
        <div className="card p-4 mb-4">
          <h4>
            {selectedExerciseId ? "Edit Exercise" : "Create New Exercise"}
          </h4>

          <form onSubmit={handleSubmit}>
            <input
              className="form-control mb-2"
              placeholder="Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              required
            />

            <textarea
              className="form-control mb-2"
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              required
            />

            <input
              className="form-control mb-3"
              placeholder="Type"
              value={form.type}
              onChange={(e) =>
                setForm({ ...form, type: e.target.value })
              }
              required
            />

            <div className="d-flex gap-2">
              <button className="btn btn-primary">
                {selectedExerciseId ? "Update" : "Create"}
              </button>

              {selectedExerciseId && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Exercise List */}
      <div className="col-md-7">
        <div className="card p-3">
          <h5>Existing Exercises</h5>

          {exercises.length === 0 && (
            <div className="text-muted">No exercises found.</div>
          )}

          <ul className="list-group list-group-flush">
            {exercises.map((exercise) => (
              <li
                key={exercise.id}
                className="list-group-item d-flex justify-content-between align-items-start"
              >
                <div>
                  <strong>{exercise.name}</strong>
                  <div className="text-muted">
                    {exercise.description}
                  </div>
                  <span className="badge bg-secondary">
                    {exercise.type}
                  </span>
                </div>

                <div className="btn-group">
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => handleEdit(exercise)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(exercise.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
