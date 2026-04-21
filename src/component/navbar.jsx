import '../style/com.css';
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <ul className="navbar-list">
        <li><Link to="/" className="navbar-link">Home</Link></li>
        <li><Link to="/about" className="navbar-link">About</Link></li>
        <li><Link to="/kuliah" className="navbar-link">Kuliah IT</Link></li>
        <li><Link to="/profile" className="navbar-link">Profil</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
