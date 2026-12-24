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
import Navbar from "./components/Navbar.jsx";

function Home() {
  const { user, logout, loading } = useAuth();

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
   
     
    <div>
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

      <h1>Balkan Caffe – mesto za razgovor</h1>

      {user ? (
        <div>
          <h2>Dobrodošao, {user.username}!</h2>

          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <div>
          <p>Nisi prijavljen.</p>

          <Link to="/login">Login</Link>
        </div>
      )}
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
