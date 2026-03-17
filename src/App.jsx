import React from "react";
import Navbar from "./components/Navbar"; // ✅ fixed
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Player from "./components/Player";
import PlaylistPage from "./pages/PlaylistPage.jsx"
import ProtectedRoute from "./pages/ProtectedRoute.jsx";


const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Navbar /> {/* ✅ now works */}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/playlist/:playlistId" element={<PlaylistPage />} />
          <Route
            path="/protected"
            element={
              <ProtectedRoute>
                <div>Protected Content</div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
      <Player />
    </div>
  );
};

export default App;
