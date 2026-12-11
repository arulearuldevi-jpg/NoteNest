
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateNote({ onAdd }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please fill in all fields");
      return;
    }

    const newNote = {
      id: Date.now(),
      title,
      content,
    };

    onAdd(newNote);
    navigate("/");
  };

  return (
    <div className="create-page">
      <h1>Create New Note</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write your note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button type="submit">Save Note</button>
      </form>
    </div>
  );
}

export default CreateNote;
