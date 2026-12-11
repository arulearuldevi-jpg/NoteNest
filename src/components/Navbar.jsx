
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>NoteNest</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/create">Create Note</Link>
      </div>
    </nav>
  );
}

export default Navbar;
