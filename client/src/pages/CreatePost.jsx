
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

import "../styles/CreatePost.css";

function CreatePost() {

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [category, setCategory] = useState("General");

    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();

        if (!title.trim() || !content.trim()) {
            setError("Popuni naslov i sadržaj objave.");
            return;
        }

        try {
            setSaving(true);
            setError("");

            await api.post("/posts", {
                title: title.trim(),
                content: content.trim(),
                category
            });

            navigate("/posts");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Greška pri kreiranju objave."
            );
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className="create-post-container">

            <div className="create-post-card">

                <div className="create-post-header">
                    <h1>Nova objava</h1>

                    <p>
                        Pokreni novu temu i podeli svoje mišljenje
                        sa ostalim članovima foruma.
                    </p>
                </div>

                {error && (
                    <div className="create-post-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label htmlFor="title">
                            Naslov objave
                        </label>

                        <input
                            id="title"
                            type="text"
                            placeholder="Unesi naslov..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="category">
                            Kategorija
                        </label>

                        <select
                            id="category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option value="General">General</option>
                            <option value="Technology">Technology</option>
                            <option value="Programming">Programming</option>
                            <option value="Education">Education</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="content">
                            Sadržaj objave
                        </label>

                        <textarea
                            id="content"
                            placeholder="Napiši svoju objavu..."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            required
                        />
                    </div>

                    <div className="create-post-buttons">

                        <button
                            type="submit"
                            disabled={saving}
                        >
                            {saving ? "Objavljivanje..." : "Objavi"}
                        </button>

                        <button
                            type="button"
                            className="cancel-button"
                            onClick={() => navigate("/posts")}
                        >
                            Odustani
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default CreatePost;
