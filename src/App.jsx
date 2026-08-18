import AppRoutes from "./routes/AppRoutes";
import { fetchCurrentUser } from "./features/auth/authSlice";
import Navbar from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

function App() {
  const dispatch = useDispatch();

  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const hideSidebar =
    location.pathname === "/login" || location.pathname === "/register";

  const { initialized, initializing } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!initialized && !initializing) {
      dispatch(fetchCurrentUser());
    }
  }, [dispatch, initialized, initializing]);

  if (!initialized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-zinc-100">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar
        hideSearch={hideSidebar}
        onMenuClick={() => setSidebarOpen(true)}
      />

      <div className="flex">
        {!hideSidebar && (
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        )}

        <main className="min-w-0 flex-1 p-6">
          <AppRoutes />
        </main>
      </div>
    </div>
  );
}

export default App;
