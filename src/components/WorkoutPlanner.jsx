import React, { useState, useEffect } from 'react';

const API_BASE = 'http://localhost:8080/api';

const WorkoutPlannerApp = () => {
  const [activeTab, setActiveTab] = useState('list-workouts');
  const [users, setUsers] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [workouts, setWorkouts] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState('');
  
  const [exerciseForm, setExerciseForm] = useState({
    name: '',
    description: '',
    type: 'Cardio'
  });
  
  const [workoutDateForm, setWorkoutDateForm] = useState({
    userId: '',
    exerciseId: '',
    date: ''
  });

  const [alert, setAlert] = useState({ show: false, message: '', type: '' });

  useEffect(() => {
    fetchUsers();
    fetchExercises();
  }, []);

  useEffect(() => {
    if (selectedUserId) {
      fetchWorkoutsByDate(selectedUserId);
    }
  }, [selectedUserId]);

  const showAlert = (message, type = 'success') => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert({ show: false, message: '', type: '' }), 3000);
  };

  const fetchUsers = async () => {
    try {
      const response = await fetch(`${API_BASE}/user/all`);
      const data = await response.json();
      setUsers(data);
      if (data.length > 0 && !selectedUserId) {
        setSelectedUserId(data[0].id);
        setWorkoutDateForm(prev => ({ ...prev, userId: data[0].id }));
      }
    } catch (error) {
      showAlert('Error fetching users', 'danger');
    }
  };

  const fetchExercises = async () => {
    try {
      const response = await fetch(`${API_BASE}/exercise/all`);
      const data = await response.json();
      setExercises(data);
    } catch (error) {
      showAlert('Error fetching exercises', 'danger');
    }
  };

  const fetchWorkoutsByDate = async (userId) => {
    try {
      const response = await fetch(`${API_BASE}/user/${userId}/exercises-by-date`);
      const data = await response.json();
      setWorkouts(data);
    } catch (error) {
      showAlert('Error fetching workouts', 'danger');
    }
  };

  const handleCreateExercise = async () => {
    if (!exerciseForm.name || !exerciseForm.description) {
      showAlert('Please fill in all fields', 'warning');
      return;
    }
    
    try {
      const response = await fetch(`${API_BASE}/exercise/new`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(exerciseForm)
      });
      
      if (response.ok) {
        showAlert('Exercise created successfully!');
        setExerciseForm({ name: '', description: '', type: 'Cardio' });
        fetchExercises();
      }
    } catch (error) {
      showAlert('Error creating exercise', 'danger');
    }
  };

  const handleAddWorkoutDate = async () => {
    if (!workoutDateForm.userId || !workoutDateForm.exerciseId || !workoutDateForm.date) {
      showAlert('Please fill in all fields', 'warning');
      return;
    }
    
    try {
      const response = await fetch(`${API_BASE}/date/new`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: parseInt(workoutDateForm.userId),
          exerciseId: parseInt(workoutDateForm.exerciseId),
          date: workoutDateForm.date
        })
      });
      
      if (response.ok) {
        showAlert('Workout date added successfully!');
        setWorkoutDateForm(prev => ({ ...prev, exerciseId: '', date: '' }));
        if (selectedUserId) {
          fetchWorkoutsByDate(selectedUserId);
        }
      }
    } catch (error) {
      showAlert('Error adding workout date', 'danger');
    }
  };

  const handleDeleteWorkoutDate = async (dateId) => {
    try {
      const response = await fetch(`${API_BASE}/date/delete/${dateId}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        showAlert('Workout removed successfully!');
        if (selectedUserId) {
          fetchWorkoutsByDate(selectedUserId);
        }
      }
    } catch (error) {
      showAlert('Error removing workout', 'danger');
    }
  };

  return (
    <div className="container py-4">
      <h1 className="mb-4 text-center">Workout Planner</h1>
      
      {alert.show && (
        <div className={`alert alert-${alert.type} alert-dismissible fade show`} role="alert">
          {alert.message}
          <button type="button" className="btn-close" onClick={() => setAlert({ show: false, message: '', type: '' })}></button>
        </div>
      )}

      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'list-workouts' ? 'active' : ''}`}
            onClick={() => setActiveTab('list-workouts')}
          >
            Workouts by Date
          </button>
        </li>
            <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'add-workout' ? 'active' : ''}`}
            onClick={() => setActiveTab('add-workout')}
          >
            Add Workout Date
          </button>
        </li>
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'create-exercise' ? 'active' : ''}`}
            onClick={() => setActiveTab('create-exercise')}
          >
            Create Exercise
          </button>
        </li>
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'view-exercises' ? 'active' : ''}`}
            onClick={() => setActiveTab('view-exercises')}
          >
            View Exercises
          </button>
        </li>
      </ul>

      {activeTab === 'create-exercise' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title mb-0">Create New Exercise</h3>
          </div>
          <div className="card-body">
            <div className="mb-3">
              <label className="form-label">Exercise Name</label>
              <input
                type="text"
                className="form-control"
                value={exerciseForm.name}
                onChange={(e) => setExerciseForm({ ...exerciseForm, name: e.target.value })}
                placeholder="e.g., 5km Run"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                rows="3"
                value={exerciseForm.description}
                onChange={(e) => setExerciseForm({ ...exerciseForm, description: e.target.value })}
                placeholder="Describe the exercise..."
              ></textarea>
            </div>
            <div className="mb-3">
              <label className="form-label">Type</label>
              <select
                className="form-select"
                value={exerciseForm.type}
                onChange={(e) => setExerciseForm({ ...exerciseForm, type: e.target.value })}
              >
                <option value="Cardio">Cardio</option>
                <option value="Weights">Weights</option>
                <option value="Flexibility">Flexibility</option>
                <option value="Sports">Sports</option>
              </select>
            </div>
            <button onClick={handleCreateExercise} className="btn btn-primary">Create Exercise</button>
          </div>
        </div>
      )}

      {activeTab === 'add-workout' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title mb-0">Add Exercise to Workout Plan</h3>
          </div>
          <div className="card-body">
            <div className="mb-3">
              <label className="form-label">User</label>
              <select
                className="form-select"
                value={workoutDateForm.userId}
                onChange={(e) => setWorkoutDateForm({ ...workoutDateForm, userId: e.target.value })}
              >
                <option value="">Select User</option>
                {users.map(user => (
                  <option key={user.id} value={user.id}>
                    {user.firstName} {user.lastName}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Exercise</label>
              <select
                className="form-select"
                value={workoutDateForm.exerciseId}
                onChange={(e) => setWorkoutDateForm({ ...workoutDateForm, exerciseId: e.target.value })}
              >
                <option value="">Select Exercise</option>
                {exercises.map(exercise => (
                  <option key={exercise.id} value={exercise.id}>
                    {exercise.name} ({exercise.type})
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Date</label>
              <input
                type="date"
                className="form-control"
                value={workoutDateForm.date}
                onChange={(e) => setWorkoutDateForm({ ...workoutDateForm, date: e.target.value })}
              />
            </div>
            <button onClick={handleAddWorkoutDate} className="btn btn-primary">Add to Workout Plan</button>
          </div>
        </div>
      )}

      {activeTab === 'view-exercises' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title mb-0">All Available Exercises</h3>
          </div>
          <div className="card-body">
            {exercises.length === 0 ? (
              <p className="text-muted">No exercises available. Create one to get started!</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Description</th>
                      <th>Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {exercises.map(exercise => (
                      <tr key={exercise.id}>
                        <td>{exercise.name}</td>
                        <td>{exercise.description}</td>
                        <td><span className="badge bg-primary">{exercise.type}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'list-workouts' && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title mb-0">Workouts by Date</h3>
          </div>
          <div className="card-body">
            <div className="mb-3">
              <label className="form-label">Select User</label>
              <select
                className="form-select"
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
              >
                {users.map(user => (
                  <option key={user.id} value={user.id}>
                    {user.firstName} {user.lastName}
                  </option>
                ))}
              </select>
            </div>

            {workouts.length === 0 ? (
              <p className="text-muted">No workouts scheduled yet.</p>
            ) : (
              workouts.map((workout, idx) => (
                <div key={idx} className="card mb-3">
                  <div className="card-header bg-light">
                    <h5 className="mb-0">{new Date(workout.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</h5>
                  </div>
                  <div className="card-body">
                    {workout.exercises.map((item, i) => (
                      <div key={i} className="d-flex justify-content-between align-items-start mb-3 pb-3 border-bottom">
                        <div>
                          <h6 className="mb-1">{item.exercise.name}</h6>
                          <p className="mb-1 text-muted">{item.exercise.description}</p>
                          <span className="badge bg-success">{item.exercise.type}</span>
                        </div>
                        <button 
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDeleteWorkoutDate(item.dateTracking.id)}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkoutPlannerApp;