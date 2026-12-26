import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useAuth } from "./context/AuthContext.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Profile from "./pages/Profile.jsx";
import Posts from "./pages/Posts.jsx";
import PostDetails from "./pages/PostDetails.jsx";
import CreatePost from "./pages/CreatePost.jsx";
import EditPost from "./pages/EditPost.jsx";

import "./styles/Navbar.css";
import "./styles/Home.css";
import Navbar from "./components/Navbar.jsx";


function Home() {
    const { user, logout } = useAuth();

    return (
        <div className="home-page">

            <Helmet>
                <title>Balkan Caffe – Mesto za razgovor i razmenu ideja</title>

                <meta
                    name="description"
                    content="Balkan Caffe je mesto za razgovor, razmenu mišljenja, iskustava, saveta i zanimljivih tema."
                />

                <link
                    rel="canonical"
                    href="https://balkanforum.vercel.app/"
                />
            </Helmet>

            <section className="home-hero">

                <div className="home-content">

                    <span className="home-label">
                        DOBRO DOŠAO U BALKAN CAFFE
                    </span>

                    <h1>
                        Mesto gde počinje
                        <span> dobra priča.</span>
                    </h1>

                    <p>
                        Razmenjuj mišljenja, podeli iskustva,
                        postavljaj pitanja i učestvuj u zanimljivim
                        razgovorima sa drugima.
                    </p>

                    <div className="home-buttons">

                        <Link to="/posts" className="home-primary-btn">
                            Pogledaj objave
                        </Link>

                        {!user && (
                            <Link to="/register" className="home-secondary-btn">
                                Pridruži se
                            </Link>
                        )}

                    </div>

                    {user && (
                        <div className="home-welcome">
                            <h2>Dobrodošao, {user.username}!</h2>
                            <button onClick={logout}>Logout</button>
                        </div>
                    )}

                </div>

            </section>


<section className="home-categories">

    <div className="categories-heading">
        <h2>Istraži teme</h2>
        <p>Pronađi razgovore koji te zanimaju.</p>
    </div>

    <div className="categories-grid">

        <Link to="/posts?category=knjizevnost" className="category-card">
            <span>📚</span>
            <h3>Književnost</h3>
            <p>Knjige, priče, poezija i književni razgovori.</p>
        </Link>

        <Link to="/posts?category=aforizam" className="category-card">
            <span>💡</span>
            <h3>Aforizam</h3>
            <p>Kratke misli, mudrosti i zanimljive izreke.</p>
        </Link>

        <Link to="/posts?category=muzika" className="category-card">
            <span>🎵</span>
            <h3>Muzika</h3>
            <p>Pesme, izvođači i razgovori o muzici.</p>
        </Link>

        <Link to="/posts?category=razno" className="category-card">
            <span>💬</span>
            <h3>Razno</h3>
            <p>Sve ostale teme i zanimljive diskusije.</p>
        </Link>

    </div>

</section>


<section className="home-benefits">

    <div className="benefits-heading">
        <h2>Zašto Balkan Caffe?</h2>
        <p>Više od običnog foruma – mesto za ideje i razgovore.</p>
    </div>

    <div className="benefits-grid">

        <div className="benefit-card">
            <span>💬</span>
            <h3>Sloboda izražavanja</h3>
            <p>
                Podeli svoje mišljenje, postavi pitanje
                i učestvuj u zanimljivim diskusijama.
            </p>
        </div>

        <div className="benefit-card">
            <span>🤝</span>
            <h3>Razmena iskustava</h3>
            <p>
                Uči iz tuđih iskustava i podeli
                svoje znanje sa drugima.
            </p>
        </div>

        <div className="benefit-card">
            <span>🌟</span>
            <h3>Raznovrsne teme</h3>
            <p>
                Od književnosti i muzike do svakodnevnih
                tema – svako može pronaći nešto zanimljivo.
            </p>
        </div>

    </div>

</section>


<footer className="home-footer">

    <div className="footer-content">

        <div className="footer-about">
            <h2>Balkan Caffe</h2>
            <p>
                Mesto za razgovor, razmenu mišljenja,
                iskustava i zanimljivih ideja.
            </p>
        </div>

        <div className="footer-links">
            <h3>Brzi linkovi</h3>

            <Link to="/">Početna</Link>
            <Link to="/posts">Objave</Link>
            {!user && <Link to="/register">Registracija</Link>}
        </div>

    </div>

    <div className="footer-bottom">
        <p>© 2026 Balkan Caffe. Sva prava zadržana.</p>
    </div>

</footer>




        </div>
    );
}


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<Profile />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/create-post" element={<CreatePost />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/posts/:id/edit" element={  <EditPost />} />
        </Route>

        <Route path="/posts" element={<Posts />} />
        <Route path="/posts/:id" element={<PostDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
