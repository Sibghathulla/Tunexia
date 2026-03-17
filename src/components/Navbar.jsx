import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";
import { getAuth, signOut } from "firebase/auth";

const Navbar = () => {
  const { user, setUser } = useContext(AuthContext);

  const handleLogout = async () => {
    const auth = getAuth();
    await signOut(auth);
    setUser(null);
  };

  return (
    <nav className="relative flex justify-between items-center p-4 border-b border-gray-800">
      {/* Left */}
      <h2 className="text-green-500 text-2xl font-bold">Tunexia 🎵</h2>

      {/* Center */}
      <h2 className="absolute left-1/2 transform -translate-x-1/2 text-green-400 text-3xl font-semibold tracking-wide">
        Music for every mood
      </h2>

      {/* Right */}
      <div className="flex items-center space-x-4">
        {user ? (
          <>
            <span className="text-white">
              Hello, {user.displayName || user.email}
            </span>
            <button
              onClick={handleLogout}
              className="bg-green-500 text-black px-4 py-1 rounded font-bold hover:opacity-90"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="text-green-500 font-bold" to="/login">
              Login
            </Link>
            <Link className="text-green-500 font-bold" to="/signup">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
