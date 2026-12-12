
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api";

import "../styles/CreatePost.css";

function EditPost() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [category, setCategory] = useState("General");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [loadError, setLoadError] = useState("");

    // Učitavanje postojeće objave
    useEffect(() => {

        async function getPost() {
            try {
                const res = await api.get(`/posts/${id}`);

                setTitle(res.data.title || "");
                setContent(res.data.content || "");
                setCategory(res.data.category || "General");

            } catch (error) {
                setLoadError(
                    error.response?.data?.message ||
                    "Nije moguće učitati objavu."
                );

            } finally {
                setLoading(false);
            }
        }

        getPost();

    }, [id]);

    // Čuvanje izmene
    async function handleSubmit(e) {
        e.preventDefault();

        if (!title.trim() || !content.trim()) {
            setError("Naslov i sadržaj ne mogu biti prazni.");
            return;
        }

        try {
            setSaving(true);
            setError("");

            await api.put(`/posts/${id}`, {
                title: title.trim(),
                content: content.trim(),
                category
            });

            navigate(`/posts/${id}`);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Greška prilikom izmene objave."
            );

        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return <p>Učitavanje objave...</p>;
    }

    if (loadError) {
        return (
            <div className="create-post-container">
                <p className="create-post-error">{loadError}</p>
                <button onClick={() => navigate("/posts")}>
                    Nazad na objave
                </button>
            </div>
        );
    }

    return (
        <div className="create-post-container">

            <div className="create-post-card">

                <div className="create-post-header">
                    <h1>Izmena objave</h1>

                    <p>
                        Izmeni naslov, sadržaj ili kategoriju svoje objave.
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
                            {saving ? "Čuvanje..." : "Sačuvaj izmene"}
                        </button>

                        <button
                            type="button"
                            className="cancel-button"
                            onClick={() => navigate(`/posts/${id}`)}
                        >
                            Odustani
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default EditPost;
