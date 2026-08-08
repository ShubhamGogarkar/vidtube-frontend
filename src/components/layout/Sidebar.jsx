import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

function Sidebar() {
  const { isAuthenticated } = useSelector(
    (state) => state.auth
  );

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



return (
  <aside className="hidden w-60 shrink-0 border-r border-zinc-800 bg-zinc-950 p-4 md:block">
    <nav className="space-y-1">
      {publicLinks.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          end={link.path === "/"}
          className={getLinkClass}
        >
          {link.name}
        </NavLink>
      ))}
      {isAuthenticated &&
  privateLinks.map((link) => (
    <NavLink
      key={link.path}
      to={link.path}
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
      className={getLinkClass}
    >
      Dashboard
    </NavLink>

    <NavLink
      to="/upload"
      className={getLinkClass}
    >
      Upload video
    </NavLink>

    <NavLink
      to="/settings"
      className={getLinkClass}
    >
      Settings
    </NavLink>
  </>
  )}
  </nav>
  </aside>
  );
}

export default Sidebar;