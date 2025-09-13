import { Link } from "react-router-dom";
function Header() {
  return (
    <header className="header-top ">
      <nav className="p-2 bg-secondary text-white d-flex align-items-center  gap-4">
        <Link to="/">Profile</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/search">Search</Link>
      </nav>
    </header>
  );
}

export default Header;
