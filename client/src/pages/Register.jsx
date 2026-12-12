
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "../styles/Auth.css";

function Register() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setError("");
            setSuccess("");

            await register(username, email, password);

            setSuccess("Registracija je uspešna!");

            navigate("/login");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Greška prilikom registracije."
            );
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-card">

                <div className="auth-header">
                    <h1>Kreiraj nalog</h1>
                    <p>Pridruži se našoj forum zajednici</p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="auth-group">
                        <label>Korisničko ime</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Unesi korisničko ime"
                            required
                        />
                    </div>

                    <div className="auth-group">
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Unesi email adresu"
                            required
                        />
                    </div>

                    <div className="auth-group">
                        <label>Lozinka</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Unesi lozinku"
                            required
                        />
                    </div>

                    {error && (
                        <div className="auth-error">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="auth-success">
                            {success}
                        </div>
                    )}

                    <button type="submit" className="auth-button">
                        Registruj se
                    </button>

                </form>

                <div className="auth-footer">
                    Već imaš nalog?{" "}
                    <Link to="/login">Prijavi se</Link>
                </div>

            </div>

        </div>
    );
}

export default Register;
