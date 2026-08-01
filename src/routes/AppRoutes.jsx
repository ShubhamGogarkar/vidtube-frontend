import { Routes, Route } from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Search from "../pages/Search";
import Watch from "../pages/Watch";
import Channel from "../pages/Channel";
import Subscriptions from "../pages/Subscriptions";
import LikedVideos from "../pages/LikedVideos";
import Playlists from "../pages/Playlists";
import PlaylistDetail from "../pages/PlaylistDetail";
import History from "../pages/History";
import Dashboard from "../pages/Dashboard";
import UploadVideo from "../pages/UploadVideo";
import EditVideo from "../pages/EditVideo";
import Settings from "../pages/Settings";
import NotFound from "../pages/NotFound";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/search" element={<Search />} />
        <Route path="/watch/:videoId" element={<Watch />} />

        <Route path="/c/:username" element={<Channel />} />

        <Route
          path="/subscriptions"
          element={<Subscriptions />}
        />

        <Route
          path="/liked-videos"
          element={<LikedVideos />}
        />

        <Route path="/playlists" element={<Playlists />} />

        <Route
          path="/playlists/:playlistId"
          element={<PlaylistDetail />}
        />

        <Route path="/history" element={<History />} />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route path="/upload" element={<UploadVideo />} />

        <Route
          path="/edit-video/:videoId"
          element={<EditVideo />}
        />

        <Route path="/settings" element={<Settings />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;