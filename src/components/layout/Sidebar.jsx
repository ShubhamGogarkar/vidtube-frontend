import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../../features/auth/authSlice";

function Sidebar({ isOpen, onClose }) {
  const { isAuthenticated, loading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const publicLinks = [
    {
      name: "Home",
      path: "/",
    },
  ];

  const privateLinks = [
    {
      name: "Subscriptions",
      path: "/subscriptions",
    },
    {
      name: "Liked videos",
      path: "/liked-videos",
    },
    {
      name: "Playlists",
      path: "/playlists",
    },
    {
      name: "History",
      path: "/history",
    },
  ];

  const getLinkClass = ({ isActive }) => {
    return `block rounded-lg px-3 py-2 text-sm ${
      isActive
        ? "bg-zinc-800 text-white"
        : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
    }`;
  };

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      onClose();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed left-0 top-16 z-50 h-[calc(100vh-4rem)] w-60 border-r border-zinc-800 bg-zinc-950 p-4 transition-transform duration-200 md:static md:z-auto md:block md:h-auto md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-4 flex items-center justify-between md:hidden">
          <span className="font-semibold">Menu</span>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
            aria-label="Close menu"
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
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <nav className="space-y-1">
          {publicLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={getLinkClass}
              onClick={onClose}
            >
              {link.name}
            </NavLink>
          ))}
          {isAuthenticated &&
            privateLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={onClose}
                className={getLinkClass}
              >
                {link.name}
              </NavLink>
            ))}
          {isAuthenticated && (
            <>
              <div className="my-4 border-t border-zinc-800" />

              <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Creator
              </p>

              <NavLink
                to="/dashboard"
                onClick={onClose}
                className={getLinkClass}
              >
                Dashboard
              </NavLink>

              <NavLink to="/upload" onClick={onClose} className={getLinkClass}>
                Upload video
              </NavLink>

              <NavLink
                to="/settings"
                onClick={onClose}
                className={getLinkClass}
              >
                Settings
              </NavLink>
            </>
          )}

          {isAuthenticated && (
            <button
              type="button"
              onClick={handleLogout}
              disabled={loading}
              className="mt-4 flex w-full items-center rounded-lg border-t border-zinc-800 px-3 py-3 pt-4 text-left text-sm text-red-400 hover:bg-zinc-900 hover:text-red-300 md:hidden"
            >
              {loading ? "Logging out..." : "Logout"}
            </button>
          )}
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
