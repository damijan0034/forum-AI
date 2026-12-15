
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

import "../styles/Auth.css";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    async function handleSubmit(e) {
    e.preventDefault();

    console.log("1. Submit pokrenut");

    try {
        setSaving(true);
        setError("");

        console.log("2. Pozivam login funkciju");

        await login(email.trim(), password);

        console.log("3. Login uspešan");

        navigate("/");

    } catch (error) {
        console.log("LOGIN ERROR:", error);

        setError(
            error.response?.data?.message ||
            "Greška prilikom prijavljivanja."
        );
    } finally {
        setSaving(false);
    }
}
    return (
        <div className="auth-container">

            <div className="auth-card">

                <div className="auth-header">
                    <h1>Dobro došao nazad!</h1>
                    <p>Prijavi se na svoj forum nalog.</p>
                </div>

                {error && (
                    <div className="auth-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="auth-group">
                        <label htmlFor="email">
                            Email adresa
                        </label>

                        <input
                            id="email"
                            type="email"
                            placeholder="Unesi email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="auth-group">
                        <label htmlFor="password">
                            Lozinka
                        </label>

                        <input
                            id="password"
                            type="password"
                            placeholder="Unesi lozinku"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="auth-button"
                        disabled={saving}
                    >
                        {saving ? "Prijavljivanje..." : "Prijavi se"}
                    </button>

                </form>

                <div className="auth-footer">
                    <p>
                        Nemaš nalog?
                        {" "}
                        <Link to="/register">
                            Registruj se
                        </Link>
                    </p>
                </div>

            </div>

        </div>
    );
}

export default Login;
