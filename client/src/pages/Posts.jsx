
import { useState, useEffect } from "react";
import api from "../api/api";
import { Link } from "react-router-dom";
import "../styles/Posts.css";

function Posts() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        const getPosts = async () => {
            try {
                setLoading(true);

                const res = await api.get("/posts", {
                    params: {
                        page,
                        search,
                        category
                    }
                });

                setPosts(res.data.posts);
                setTotalPages(res.data.totalPages);

            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        getPosts();

    }, [page, search, category]);

    if (loading) {
        return <p>Učitavanje objava...</p>;
    }

    return (
        <div className="posts-container">

            <div className="posts-header">
                <h1>Forum – objave</h1>
            </div>

            <div className="posts-controls">

                <input
                    type="text"
                    placeholder="Pretraži objave..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                    }}
                />

                <select
                    value={category}
                    onChange={(e) => {
                        setCategory(e.target.value);
                        setPage(1);
                    }}
                >
                    <option value="All">Sve kategorije</option>
                    <option value="General">General</option>
                    <option value="Technology">Technology</option>
                    <option value="Programming">Programming</option>
                    <option value="Education">Education</option>
                </select>

            </div>

            {posts.length === 0 ? (
                <p>Nema objava koje odgovaraju pretrazi.</p>
            ) : (
                posts.map((post) => (
                    <div className="post-card" key={post._id}>

                        <Link to={`/posts/${post._id}`}>
                            <h2>{post.title}</h2>
                            <p>{post.content}</p>
                        </Link>

                        <p>
                            Kategorija: {post.category}
                        </p>

                        <p className="post-likes">
                            ❤️ {post.likes?.length || 0} Likes
                        </p>

                    </div>
                ))
            )}

            <div className="pagination">

                <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                >
                    Previous
                </button>

                <span>
                    Stranica {page} od {totalPages}
                </span>

                <button
                    onClick={() => setPage(page + 1)}
                    disabled={page >= totalPages}
                >
                    Next
                </button>

            </div>

        </div>
    );
}

export default Posts;
