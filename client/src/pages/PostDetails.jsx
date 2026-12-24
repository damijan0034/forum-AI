
import { useState, useEffect } from "react";
import {
    Link,
    useParams,
    useNavigate
} from "react-router-dom";

import api from "../api/api";
import { useAuth } from "../context/AuthContext.jsx";

import "../styles/PostDetails.css";
import { Helmet } from "react-helmet-async";

function PostDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const { user } = useAuth();

    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    const [comments, setComments] = useState([]);
    const [commentContent, setCommentContent] = useState("");
    const [commentsLoading, setCommentsLoading] = useState(true);
    const [commentError, setCommentError] = useState("");

    const [likeLoading, setLikeLoading] = useState(false);
    const [likeError, setLikeError] = useState("");

    const userId = user?._id || user?.id;



    // Učitavanje objave
    useEffect(() => {
        async function getPost() {
            try {
                const res = await api.get(`/posts/${id}`);
                setPost(res.data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        }

        getPost();
    }, [id]);

    // Učitavanje komentara
    useEffect(() => {
        async function getComments() {
            try {
                const res = await api.get(`/comments/${id}`);
                setComments(res.data);
            } catch (error) {
                console.log(error);
                setCommentError("Greška pri učitavanju komentara.");
            } finally {
                setCommentsLoading(false);
            }
        }

        getComments();
    }, [id]);

    // Dodavanje komentara
    async function handleCommentSubmit(e) {
        e.preventDefault();

        if (!commentContent.trim()) {
            return;
        }

        try {
            await api.post(`/comments/${id}`, {
                content: commentContent.trim()
            });

            setCommentContent("");

            const res = await api.get(`/comments/${id}`);
            setComments(res.data);

            setCommentError("");

        } catch (error) {
            setCommentError(
                error.response?.data?.message ||
                "Greška pri dodavanju komentara."
            );
        }
    }

    // Lajkovanje objave
    async function handleToggleLike() {
        try {
            setLikeLoading(true);
            setLikeError("");

            const res = await api.put(`/posts/${id}/like`);

            setPost(currentPost => ({
                ...currentPost,
                likes: res.data.likes
            }));

        } catch (error) {
            setLikeError(
                error.response?.data?.message ||
                "Greška pri lajkovanju."
            );
        } finally {
            setLikeLoading(false);
        }
    }

    // Brisanje objave
    async function handleDelete() {

        const confirmDelete = window.confirm(
            "Da li ste sigurni da želite da obrišete objavu?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await api.delete(`/posts/${id}`);
            navigate("/posts");

        } catch (error) {
            console.log(error);
        }
    }

    if (loading) {
        return <p>Učitavanje...</p>;
    }

    if (!post) {
        return <p>Objava nije pronađena.</p>;
    }

    const metaDescription = post.content
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .substring(0, 155);

    
const postSchema = {
    "@context": "https://schema.org",
    "@type": "DiscussionForumPosting",
    "headline": post.title,
    "articleBody": post.content,
    "datePublished": post.createdAt,
    "dateModified": post.updatedAt || post.createdAt,
    "author": {
        "@type": "Person",
        "name": post.author?.username
    },
    "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://balkanforum.vercel.app/posts/${id}/`
    }
};

    const isLiked = userId && post.likes?.some(
        like => String(like?._id || like) === String(userId)
    );

    const likesCount = post.likes?.length || 0;

    const isAuthor =
        userId &&
        String(post.author?._id || post.author) === String(userId);

    return (
        <main className="post-details-container">
<Helmet>
    <title>{post.title} | Balkan Caffe</title>

   <meta
    name="description"
    content={metaDescription}
/>

    <meta property="og:type" content="article" />

    <meta
    property="article:section"
    content={post.category || "Ostalo"}
/>

    <meta
    property="og:image"
    content="https://balkanforum.vercel.app/favicon.png"
/>

<meta
    name="twitter:card"
    content="summary"
/>

    <meta
        property="og:title"
        content={`${post.title} | Balkan Caffe`}
    />

  <meta
    property="og:description"
    content={metaDescription}
/>

    <meta
        property="og:url"
        content={`https://balkanforum.vercel.app/posts/${id}`}
    />

    <link
    rel="canonical"
    href={`https://balkanforum.vercel.app/posts/${id}/`}
/>

    {post.createdAt && (
        <meta
            property="article:published_time"
            content={post.createdAt}
        />
    )}

    <script type="application/ld+json">
    {JSON.stringify(postSchema)}
</script>
</Helmet>

            <Link to="/posts" className="back-link">
                ← Sve objave
            </Link>

            {/* Glavna objava */}

            <article className="post-detail-card">

                <div className="post-detail-meta">
                    <span className="post-category">
                        {post.category || "knjizevnost"}
                    </span>

                    {post.createdAt && (
                        <span>
                            {new Date(post.createdAt).toLocaleDateString("sr-RS")}
                        </span>
                    )}
                </div>

                <h1>{post.title}</h1>

                <p className="post-author">
                    Autor: {post.author?.username}
                </p>

                <div className="post-detail-content">
                    {post.content}
                </div>

                <div className="post-detail-actions">

                    <div className="like-group">

                        {user && !isAuthor ? (
                            <button
                                className={`like-button ${isLiked ? "liked" : ""}`}
                                onClick={handleToggleLike}
                                disabled={likeLoading}
                            >
                                {likeLoading
                                    ? "Učitavanje..."
                                    : isLiked
                                        ? "♥ Unlike"
                                        : "♡ Like"
                                }
                            </button>
                        ) : (
                            <p>Ne možeš lajkovati  sopstvenu objavu.</p>
                        )}

                        

                        <span className="like-count">
                            ♥ {likesCount} Likes
                        </span>

                    </div>

                    

                    {isAuthor && (
                        <div className="owner-actions">

                            <Link
                                to={`/posts/${id}/edit`}
                                className="edit-button"
                            >
                                Edit Post
                            </Link>

                            <button
                                className="delete-button"
                                onClick={handleDelete}
                            >
                                Delete Post
                            </button>

                        </div>
                    )}

                </div>

                {likeError && (
                    <p className="error-message">{likeError}</p>
                )}

            </article>

            {/* Komentari */}

            <section className="comments-section">

                <h2>
                    Komentari ({comments.length})
                </h2>

                {commentsLoading ? (
                    <p>Učitavanje komentara...</p>
                ) : comments.length === 0 ? (
                    <p>Još nema komentara.</p>
                ) : (
                    <div className="comments-list">

                        {comments.map(comment => (
                            <div
                                className="comment-card"
                                key={comment._id}
                            >

                                <p>{comment.content}</p>

                                <div className="comment-meta">
                                    <span>
                                        {comment.author?.username}
                                    </span>

                                    <small>
                                        {new Date(
                                            comment.createdAt
                                        ).toLocaleString("sr-RS")}
                                    </small>
                                </div>

                            </div>
                        ))}

                    </div>
                )}

                {/* Forma za komentar */}

                {user && !isAuthor ? (
                    <form
                        className="comment-form"
                        onSubmit={handleCommentSubmit}
                    >

                        <h3>Napiši komentar</h3>

                        <textarea
                            placeholder="Šta misliš o ovoj temi?"
                            value={commentContent}
                            onChange={e => setCommentContent(e.target.value)}
                            required
                        />

                        <button type="submit">
                            Dodaj komentar
                        </button>

                    </form>
                ) : (
                    <p>
                        ne možeš lajkovati niti komentarisati sopstvenu objavu.
                    </p>
                )}

                {commentError && (
                    <p className="error-message">
                        {commentError}
                    </p>
                )}

            </section>

        </main>
    );
}

export default PostDetails;
