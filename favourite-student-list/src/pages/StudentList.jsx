import { useStudents } from "../context/StudentContext";

function StudentList() {
  const { students, favourites, addFavourite } = useStudents();

  return (
    <div className="container">
      <h2>List of Students</h2>

      {students.map((student) => {
        const alreadyAdded = favourites.some(
          (item) => item.id === student.id
        );

        return (
          <div className="student" key={student.id}>
            <span>
              {student.id}. {student.name}
            </span>

            <button
              disabled={alreadyAdded}
              onClick={() => addFavourite(student)}
            >
              {alreadyAdded ? "Added" : "Add to Favourite"}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default StudentList;