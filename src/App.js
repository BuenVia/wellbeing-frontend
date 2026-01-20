/* import WorkoutPlannerApp from "./components/WorkoutPlanner";

function App() {

  return (
    <div className="App">

      <WorkoutPlannerApp />

    </div>
  );
}

export default App;
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import CreateExercise from "./pages/CreateExercise";
import AddWorkoutDate from "./pages/AddWorkoutDate";
import ViewPlannedWorkouts from "./pages/ViewPlannedWorkouts";
import WorkoutsByDate from "./pages/WorkoutsByDate";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<ViewPlannedWorkouts />} />
          <Route path="/exercises/new" element={<CreateExercise />} />
          <Route path="/workouts/new" element={<AddWorkoutDate />} />
          <Route path="/workouts" element={<WorkoutsByDate />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
