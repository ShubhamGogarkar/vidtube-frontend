import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";

import { logoutUser } from "../../features/auth/authSlice";

function Navbar({ onMenuClick, hideSearch }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  const { user, isAuthenticated, loading } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();

      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950">
      <div className="flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="rounded-lg p-2 text-zinc-300 hover:bg-zinc-800 md:hidden"
            aria-label="Open menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <Link to="/" className="text-xl font-bold">
            VidTube
          </Link>
        </div>
        {!hideSearch && isAuthenticated && (
          <form
            onSubmit={handleSearch}
            className="mx-2 flex min-w-0 flex-1 items-center md:mx-4 md:max-w-xl"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search"
              className="w-full rounded-l-full border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-zinc-500"
            />

            <button
              type="submit"
              className="rounded-r-full border border-l-0 border-zinc-700 bg-zinc-800 px-5 py-2.5 text-zinc-200 hover:bg-zinc-700"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-4.35-4.35m2.1-5.4a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z"
                />
              </svg>
            </button>
          </form>
        )}

        <div className="flex shrink-0 items-center gap-2 md:gap-3">
          {isAuthenticated ? (
            <>
              <Link
                to="/upload"
                className="hidden rounded-lg border border-zinc-700 px-4 py-2 text-sm hover:bg-zinc-800 md:block"
              >
                Upload
              </Link>

              {user?.avatar && (
                <Link to={`/c/${user.username}`}>
                  <img
                    src={user.avatar}
                    alt={user.username}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                </Link>
              )}

              <button
                type="button"
                onClick={handleLogout}
                disabled={loading}
                className="hidden rounded-lg bg-red-600 px-4 py-2 text-sm font-medium hover:bg-red-500 md:block"
              >
                {loading ? "Logging out..." : "Logout"}
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg border border-zinc-700 px-4 py-2 text-sm hover:bg-zinc-800"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium hover:bg-red-500"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
