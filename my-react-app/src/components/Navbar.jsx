import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="nav">
      <h2>Form Builder</h2>
      <div>
        <Link to="/">Builder</Link>
        <Link to="/preview">Preview</Link>
      </div>
    </nav>
  );
}