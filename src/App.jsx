import AppRoutes from "./routes/AppRoutes";
import { fetchCurrentUser } from "./features/auth/authSlice";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";


function App() {

  const dispatch = useDispatch();

  const { initialized, initializing } = useSelector(
    (state) => state.auth
  );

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
      <header className="border-b border-zinc-800 px-6 py-4">
        <span className="text-xl font-bold">
          VidTube
        </span>
      </header>

      <main className="mx-auto max-w-7xl p-6">
        <AppRoutes />
      </main>
    </div>
  );
}

export default App;