import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/");
  };

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-black/90 backdrop-blur-md border-b border-gray-800">
      <Link to="/" className="text-red-600 text-2xl font-bold">
        NETFLIX
      </Link>

      <div className="flex gap-6 items-center text-sm">
        <Link to="/browse" className="hover:text-gray-300">
          Browse
        </Link>

        <Link to="/profile" className="hover:text-gray-300">
          Profile
        </Link>

        <button
          onClick={handleLogout}
          className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}