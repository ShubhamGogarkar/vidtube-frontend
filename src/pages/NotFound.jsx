import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <h1 className="text-7xl font-bold">404</h1>

      <p className="mt-4 text-zinc-400">
        This page doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-6 rounded-lg bg-red-600 px-5 py-2.5 font-medium hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-500"
      >
        Go Home
      </Link>
    </div>
  );
}

export default NotFound;