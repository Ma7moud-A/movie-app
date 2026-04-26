import { Link, useNavigate } from "react-router-dom";
import "../css/Navbar.css";

function NavBar() {
  const navigate = useNavigate();

  const handleHomeClick = (e) => {
    e.preventDefault();
    navigate("/", { state: { resetHome: Date.now() } });
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" onClick={handleHomeClick}>
          Movie App
        </Link>
      </div>

      <div className="navbar-links">
        <Link to="/" onClick={handleHomeClick} className="nav-link">
          Home
        </Link>

        <Link to="/favorites" className="nav-link">
          Favorites
        </Link>
      </div>
    </nav>
  );
}

export default NavBar;