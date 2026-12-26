

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "../styles/Navbar.css";
import { useState, useEffect, useRef } from "react";

function Navbar() {
    const { user, logout, loading } = useAuth();
    const navigate = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);

    const navRef = useRef(null);

useEffect(() => {
    function handleOutsideClick(event) {
        if (navRef.current && !navRef.current.contains(event.target)) {
            setMenuOpen(false);
        }
    }

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
        document.removeEventListener("pointerdown", handleOutsideClick);
    };
}, []);

   function closeMenu() {
    setTimeout(() => {
        setMenuOpen(false);
    }, 300);
}

    async function handleLogout() {
        await logout();
        closeMenu();
        navigate("/login");
    }

    return (
        <nav className="navbar" ref={navRef}>

            <div className="navbar-brand">
                <Link to="/" onClick={closeMenu}>
                    <img
                        src="/favicon.png"
                        alt="Balkan Caffe logo"
                        className="navbar-logo"
                    />
                    <span>Balkan Caffe</span>
                </Link>
            </div>

            <button
                className="hamburger"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Otvori meni"
                aria-expanded={menuOpen}
            >
                {menuOpen ? "✕" : "☰"}
            </button>

            <div className={`navbar-links ${menuOpen ? "active" : ""}`}>

                <Link to="/" className="nav-link" onClick={closeMenu}>
                    Home
                </Link>

                <Link to="/posts" className="nav-link" onClick={closeMenu}>
                    Posts
                </Link>

                {loading ? null : user ? (
                    <>
                        <Link to="/profile" className="nav-link" onClick={closeMenu}>
                            Profile
                        </Link>

                        <Link to="/create-post" className="nav-create" onClick={closeMenu}>
                            Create Post
                        </Link>

                        <button
                            className="nav-logout"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="nav-link" onClick={closeMenu}>
                            Login
                        </Link>

                        <Link to="/register" className="nav-link" onClick={closeMenu}>
                            Register
                        </Link>
                    </>
                )}

            </div>
        </nav>
    );
}

export default Navbar;
