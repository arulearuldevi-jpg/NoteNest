
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CreateNote from "./pages/CreateNote";
import EditNote from "./pages/EditNote";

import "./App.css";

function NoteApp() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (newNote) => {
    setNotes((prevNotes) => [...prevNotes, newNote]);
  };

  const updateNote = (updatedNote) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === updatedNote.id ? updatedNote : note
      )
    );
  };

  const deleteNote = (id) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      setNotes((prevNotes) =>
        prevNotes.filter((note) => note.id !== id)
      );
    }
  };

  const editNote = (id) => {
    navigate(`/edit/${id}`);
  };

  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              notes={notes}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              onEdit={editNote}
              onDelete={deleteNote}
            />
          }
        />

        <Route
          path="/create"
          element={<CreateNote onAdd={addNote} />}
        />

        <Route
          path="/edit/:id"
          element={
            <EditNote
              notes={notes}
              onUpdate={updateNote}
            />
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <NoteApp />
    </BrowserRouter>
  );
}

export default App;
