import { createContext, useContext, useState } from "react";

const StudentContext = createContext();

const students = [
  { id: 1, name: "Bharath" },
  { id: 2, name: "Praveen" },
  { id: 3, name: "Kumar" },
  { id: 4, name: "Ramya" },
  { id: 5, name: "Monica" },
  { id: 6, name: "Arun" },
  { id: 7, name: "Priya" },
  { id: 8, name: "Karthik" },
  { id: 9, name: "Divya" },
  { id: 10, name: "Santhosh" }
];

export function StudentProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  const addFavourite = (student) => {
    setFavourites((prev) =>
      prev.some((item) => item.id === student.id)
        ? prev
        : [...prev, student]
    );
  };

  const removeFavourite = (id) => {
    setFavourites((prev) =>
      prev.filter((student) => student.id !== id)
    );
  };

  return (
    <StudentContext.Provider
      value={{ students, favourites, addFavourite, removeFavourite }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  return useContext(StudentContext);
}