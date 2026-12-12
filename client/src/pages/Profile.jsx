
import { useAuth } from "../context/AuthContext.jsx";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

import "../styles/Profile.css";

function Profile() {
    const {
        user,
        loading: authLoading,
        updateProfile
    } = useAuth();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");

    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const userId = user?._id || user?.id;

    // Popunjavanje forme podacima korisnika
    useEffect(() => {
        if (user) {
            setUsername(user.username || "");
            setEmail(user.email || "");
        }
    }, [user]);

    // Učitavanje korisnikovih objava
    useEffect(() => {
        if (authLoading) {
            return;
        }

        if (!userId) {
            setLoading(false);
            return;
        }

        async function getUserPosts() {
            try {
                const res = await api.get("/posts");

                const userPosts = res.data.filter((post) => {
                    const authorId = post.author?._id || post.author;

                    return String(authorId) === String(userId);
                });

                setPosts(userPosts);

            } catch (error) {
                console.log(error);
                setError("Greška pri učitavanju objava.");

            } finally {
                setLoading(false);
            }
        }

        getUserPosts();

    }, [userId, authLoading]);

    // Izmena profila
    async function handleUpdateProfile(e) {
        e.preventDefault();

          console.log("FORM SUBMITTED");
    console.log("USERNAME:", username);
    console.log("EMAIL:", email);

        try {
            setSaving(true);
            setError("");
            setMessage("");

            await updateProfile(username, email);

            setEditing(false);
            setMessage("Profil je uspešno izmenjen.");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Greška pri izmeni profila."
            );

        } finally {
            setSaving(false);
        }
    }

    function handleCancel() {
        setUsername(user.username || "");
        setEmail(user.email || "");
        setEditing(false);
        setError("");
    }

    if (authLoading) {
        return <p>Učitavanje profila...</p>;
    }

    if (!user) {
        return <p>Morate se prijaviti.</p>;
    }

    if (loading) {
        return <p>Učitavanje objava...</p>;
    }

    const totalLikes = posts.reduce((total, post) => {
        return total + (post.likes?.length || 0);
    }, 0);

    return (
        <div className="profile-container">

            <div className="profile-card">

                <h1>Moj profil</h1>

                <p>Username: {user.username}</p>
                <p>Email: {user.email}</p>

                <button onClick={() => setEditing(!editing)}>
                    {editing ? "Cancel" : "Edit Profile"}
                </button>

                {editing && (
                    <form onSubmit={handleUpdateProfile}>

                        <div>
                            <label>Username</label>

                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <label>Email</label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" disabled={saving}>
                            {saving ? "Saving..." : "Save Changes"}
                        </button>

                        <button
                            type="button"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>

                    </form>
                )}

                {message && <p>{message}</p>}
                {error && <p>{error}</p>}

                <div className="profile-stats">

                    <div>
                        <h2>{posts.length}</h2>
                        <p>Objave</p>
                    </div>

                    <div>
                        <h2>{totalLikes}</h2>
                        <p>Lajkovi</p>
                    </div>

                </div>
            </div>

            <h2>Moje objave</h2>

            {posts.length === 0 ? (
                <p>Još nisi napisao nijednu objavu.</p>
            ) : (
                posts.map((post) => (
                    <div className="post-card" key={post._id}>

                        <h3>
                            <Link to={`/posts/${post._id}`}>
                                {post.title}
                            </Link>
                        </h3>

                        <p>{post.content}</p>

                        <p>
                            ❤️ {post.likes?.length || 0} Likes
                        </p>

                    </div>
                ))
            )}

        </div>
    );
}

export default Profile;
