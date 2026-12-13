import { useStudents } from "../context/StudentContext";

function FavouriteStudents() {
  const { favourites, removeFavourite } = useStudents();

  return (
    <div className="container">
      <h2>Favourite Students</h2>

      {favourites.length === 0 ? (
        <p>No favourite students added yet.</p>
      ) : (
        favourites.map((student, index) => (
          <div className="student" key={student.id}>
            <span>
              {index + 1}. {student.name}
            </span>

            <button
              className="remove"
              onClick={() => removeFavourite(student.id)}
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default FavouriteStudents;