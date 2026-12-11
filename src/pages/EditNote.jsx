
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditNote({ notes, onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const note = notes.find((item) => item.id === Number(id));

  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");

  if (!note) {
    return <h2>Note not found!</h2>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please fill in all fields");
      return;
    }

    onUpdate({
      ...note,
      title,
      content,
    });

    navigate("/");
  };

  return (
    <div className="edit-page">
      <h1>Edit Note</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter note title"
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your note..."
        />

        <button type="submit">Update Note</button>
      </form>
    </div>
  );
}

export default EditNote;
