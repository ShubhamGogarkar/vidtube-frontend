import AppRoutes from "./routes/AppRoutes";

function App() {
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