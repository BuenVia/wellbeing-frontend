import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Workout Planner
        </Link>
        <div className="navbar-nav">
          <Link className="nav-link" to="/exercises/new">
            Create Exercise
          </Link>
          <Link className="nav-link" to="/workouts/new">
            Add Workout Date
          </Link>
          <Link className="nav-link" to="/workouts">
            View Workouts
          </Link>
        </div>
      </div>
    </nav>
  );
}
