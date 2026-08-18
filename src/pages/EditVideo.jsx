import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getVideoByIdApi, updateVideoApi } from "../api/video.api";
import {
  MAX_THUMBNAIL_SIZE,
  ALLOWED_THUMBNAIL_TYPES,
} from "../utils/fileValidation";

function EditVideo() {
  const { videoId } = useParams();

  const navigate = useNavigate();

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [currentThumbnail, setCurrentThumbnail] = useState("");

  const [thumbnailFile, setThumbnailFile] = useState(null);

  const [thumbnailPreview, setThumbnailPreview] = useState("");

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    const loadVideo = async () => {
      try {
        setLoading(true);

        const response = await getVideoByIdApi(videoId);

        const video = response.data.data;

        setTitle(video.title || "");

        setDescription(video.description || "");

        setCurrentThumbnail(video.thumbnail || "");
      } catch (error) {
        setError(error.response?.data?.message || "Unable to load video.");
      } finally {
        setLoading(false);
      }
    };

    loadVideo();
  }, [videoId]);

  useEffect(() => {
    if (!thumbnailFile) {
      setThumbnailPreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(thumbnailFile);

    setThumbnailPreview(previewUrl);

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [thumbnailFile]);

  const handleThumbnailChange = (event) => {
    const file = event.target.files?.[0] || null;

    setError("");

    if (!file) {
      setThumbnailFile(null);
      return;
    }

    if (!ALLOWED_THUMBNAIL_TYPES.includes(file.type)) {
      setThumbnailFile(null);
      setError("Only JPG, PNG, and WebP thumbnails are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_THUMBNAIL_SIZE) {
      setThumbnailFile(null);
      setError("Thumbnail must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    setThumbnailFile(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (!title.trim()) {
      setError("Title is required.");
      return;
    }

    if (!description.trim()) {
      setError("Description is required.");
      return;
    }

    if (thumbnailFile) {
      if (!ALLOWED_THUMBNAIL_TYPES.includes(thumbnailFile.type)) {
        setError("Only JPG, PNG, and WebP thumbnails are allowed.");
        return;
      }

      if (thumbnailFile.size > MAX_THUMBNAIL_SIZE) {
        setError("Thumbnail must be smaller than 5 MB.");
        return;
      }
    }

    const formData = new FormData();

    formData.append("title", title.trim());

    formData.append("description", description.trim());

    if (thumbnailFile) {
      formData.append("thumbnail", thumbnailFile);
    }

    try {
      setSaving(true);

      await updateVideoApi(videoId, formData);

      navigate(`/watch/${videoId}`);
    } catch (error) {
      setError(error.response?.data?.message || "Unable to update video.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-6">Loading video...</div>;
  }

  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="mb-8 text-3xl font-bold">Edit Video</h1>

      {error && (
        <p className="mb-5 rounded-lg border border-red-900 bg-red-950/40 p-3 text-red-400">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-medium">Title</label>

          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 p-3 outline-none"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Description</label>

          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows="6"
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 p-3 outline-none"
          />
        </div>

        <div>
          <p className="mb-2 text-sm font-medium">Current Thumbnail</p>

          {currentThumbnail && (
            <img
              src={thumbnailPreview || currentThumbnail}
              alt={title}
              className="aspect-video w-full rounded-xl object-cover"
            />
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Replace Thumbnail
          </label>

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleThumbnailChange}
            className="block w-full text-sm text-zinc-400"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full rounded-xl bg-white px-5 py-3 font-semibold text-black disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}

export default EditVideo;
