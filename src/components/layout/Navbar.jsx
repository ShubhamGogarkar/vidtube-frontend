import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { logoutUser } from "../../features/auth/authSlice";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isAuthenticated, loading } = useSelector(
    (state) => state.auth
  );
  
  const handleLogout = async () => {
  try {
    await dispatch(logoutUser()).unwrap();

    navigate("/login");
  } catch (error) {
    console.error("Logout failed:", error);
  }
  };





  return(
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950">
    <div className="flex h-16 items-center justify-between px-4">
      <Link
        to="/"
        className="text-xl font-bold"
      >
        VidTube
      </Link>

      <div className="flex items-center gap-3">
        {isAuthenticated ? (
          <>
            <Link
              to="/upload"
              className="rounded-lg border border-zinc-700 px-4 py-2 text-sm hover:bg-zinc-800"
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
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium hover:bg-red-500"
            >
             {loading ? 'loging out' : 'logout'}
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
  )
}

export default Navbar;