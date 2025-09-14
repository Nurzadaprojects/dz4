import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
    return (
        <nav className="navbar">
            <Link to="/users">👩‍💻 Users</Link>
            <Link to="/about">ℹ️ About</Link>
        </nav>
    );
}
