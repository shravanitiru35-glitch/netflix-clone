import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem("isAuthenticated", "true");
    navigate("/browse");
  };

  return (
    <div className="bg-black min-h-screen flex items-center justify-center text-white">
      <div className="bg-zinc-900 p-10 rounded-lg w-full max-w-md">
        <h1 className="text-3xl font-bold mb-8">
          Sign In
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-3 rounded bg-zinc-800"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-6 p-3 rounded bg-zinc-800"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-red-600 hover:bg-red-700 py-3 rounded font-semibold"
        >
          Sign In
        </button>
      </div>
    </div>
  );
}