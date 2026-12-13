import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import { StudentProvider } from "./context/StudentContext";
import StudentList from "./pages/StudentList";
import FavouriteStudents from "./pages/FavouriteStudents";

import "./App.css";

function App() {
  return (
    <StudentProvider>
      <BrowserRouter basename="/favourite-student-list">
        <div className="app">

          <nav>
            <Link to="/">List of Students</Link>
            <Link to="/favourites">Favourite Students</Link>
          </nav>

          <Routes>
            <Route path="/" element={<StudentList />} />

            <Route
              path="/favourites"
              element={<FavouriteStudents />}
            />
          </Routes>

        </div>
      </BrowserRouter>
    </StudentProvider>
  );
}

export default App;