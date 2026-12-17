import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import RepoDetails from "./pages/RepoDetails";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/:username" element={<Profile />} />
        <Route
          path="/user/:username/repo/:repoName"
          element={<RepoDetails />}
        />
        <Route path="*" element={<main><h1>404 - Page not found</h1></main>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;