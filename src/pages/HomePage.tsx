import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center">
      <h1 className="text-5xl font-bold mb-6">
        Unlimited Movies & TV Shows
      </h1>

      <p className="text-gray-400 mb-8">
        Watch anywhere. Cancel anytime.
      </p>

      <Link
        to="/login"
        className="bg-red-600 px-6 py-3 rounded font-semibold hover:bg-red-700"
      >
        Get Started
      </Link>
    </div>
  );
}