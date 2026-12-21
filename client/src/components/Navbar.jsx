
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "../styles/Navbar.css";

function Navbar() {
    const { user, logout, loading } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        await logout();
        navigate("/login");
    }

    return (
        <nav className="navbar">

         <div className="navbar-brand">
    <Link to="/">
        <img
            src="/favicon.png"
            alt="Balkan Caffe logo"
            className="navbar-logo"
        />
        <span>Balkan Caffe</span>
    </Link>
</div>

            <div className="navbar-links">

                <Link to="/" className="nav-link">
                    Home
                </Link>

                <Link to="/posts" className="nav-link">
                    Posts
                </Link>

                {loading ? null : user ? (
                    <>
                        <Link to="/profile" className="nav-link">
                            Profile
                        </Link>

                        <Link to="/create-post" className="nav-create">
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
                        <Link to="/login" className="nav-link">
                            Login
                        </Link>

                        <Link to="/register" className="nav-link">
                            Register
                        </Link>
                    </>
                )}

            </div>
        </nav>
    );
}

export default Navbar;
