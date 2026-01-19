import { useState } from "react";
import CreateExercise from "./Components/CreateExercise";
import ListExercise from "./Components/ListExercise";
import SelectExercise from "./Components/SelectExercise";
import SelectUser from "./Components/SelectUser";

function App() {

  const [userId, setUserId] = useState(null)

  const getUser = (val) => {
    setUserId(val)
  }

  return (
    <div className="App">

    {/* Select user */}
    <SelectUser getUser={getUser} />
    {/* Create new exercise */}
    <CreateExercise />
    {/* Select Exercise - assign user and date */}
    <SelectExercise />
    {/* List exercises by user and date */}
    {userId ? 
    <ListExercise userId={userId} />
  :
  null  
  }
    

    </div>
  );
}

export default App;
