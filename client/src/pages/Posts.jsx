import { Helmet } from "react-helmet-async";
import { useState, useEffect } from "react";
import api from "../api/api";
import { Link } from "react-router-dom";
import "../styles/Posts.css";

import { useSearchParams } from "react-router-dom";



function Posts() {

    const [searchParams] = useSearchParams();
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState(
    searchParams.get("category") || "All"
);

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
    const urlCategory = searchParams.get("category");

    setCategory(urlCategory || "All");
    setPage(1);

}, [searchParams]);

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

   

    

    return (
        <div className="posts-container">

            <Helmet>
    <title>Objave i diskusije | Balkan Caffe</title>

    <meta
        name="description"
        content="Pogledajte najnovije objave na Balkan Caffe forumu. Razgovarajte o muzici, književnosti, aforizmima i drugim zanimljivim temama."
    />

    <meta name="robots" content="index, follow" />

    <link
        rel="canonical"
        href="https://balkanforum.vercel.app/posts"
    />

    <meta property="og:type" content="website" />
    <meta property="og:title" content="Objave i diskusije | Balkan Caffe" />
    <meta
        property="og:description"
        content="Mesto za razgovor, razmenu mišljenja i zanimljive teme."
    />
    <meta
        property="og:url"
        content="https://balkanforum.vercel.app/posts"
    />
</Helmet>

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
                    <option value="knjizevnost">knjizevnost</option>
                    <option value="aforizam">aforizam</option>
                    <option value="muzika">muzika</option>
                    <option value="razno">razno</option>
                </select>

            </div>
 
              {loading ? (
    <p>Učitavanje objava...</p>
) : posts.length === 0 ? (
    <p>Nema objava koje odgovaraju pretrazi.</p>
) : (
    posts.map((post) => (  <div className="post-card" key={post._id}>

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

             {/* {posts.length === 0 ? (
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
            )}  */}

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
