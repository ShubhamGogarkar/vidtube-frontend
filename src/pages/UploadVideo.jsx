import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { uploadVideoApi } from "../api/video.api";

function UploadVideo() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [videoFile, setVideoFile] = useState(null);

  const [thumbnailFile, setThumbnailFile] = useState(null);

  const [thumbnailPreview, setThumbnailPreview] = useState("");

  const [uploadProgress, setUploadProgress] = useState(0);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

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

    if (!videoFile) {
      setError("Video is required.");
      return;
    }

    if (!thumbnailFile) {
      setError("Thumbnail is required.");
      return;
    }

    const formData = new FormData();

    formData.append("title", title.trim());

    formData.append("description", description.trim());

    formData.append("video", videoFile);

    formData.append("thumbnail", thumbnailFile);

    try {
      setLoading(true);
      setUploadProgress(0);

      const response = await uploadVideoApi(formData, (progressEvent) => {
        if (!progressEvent.total) {
          return;
        }

        const percent = Math.round(
          (progressEvent.loaded / progressEvent.total) * 100,
        );

        setUploadProgress(percent);
      });

      const video = response.data.data;

      navigate(`/watch/${video._id}`);
    } catch (error) {
      setError(error.response?.data?.message || "Unable to upload video.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="mb-2 text-3xl font-bold">Upload Video</h1>

      <p className="mb-8 text-zinc-400">Upload a new video to your channel.</p>

      {error && (
        <p className="mb-5 rounded-lg border border-red-900 bg-red-950/40 p-3 text-red-400">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}

        <div>
          <label className="mb-2 block text-sm font-medium">Title</label>

          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter video title"
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 p-3 outline-none focus:border-zinc-500"
          />
        </div>

        {/* Description */}

        <div>
          <label className="mb-2 block text-sm font-medium">Description</label>

          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows="6"
            placeholder="Describe your video"
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 p-3 outline-none focus:border-zinc-500"
          />
        </div>

        {/* Video */}

        <div>
          <label className="mb-2 block text-sm font-medium">Video</label>

          <input
            type="file"
            accept="video/*"
            onChange={(event) => setVideoFile(event.target.files?.[0] || null)}
            className="block w-full text-sm text-zinc-400"
          />

          {videoFile && (
            <p className="mt-2 text-sm text-zinc-500">{videoFile.name}</p>
          )}
        </div>

        {/* Thumbnail */}

        <div>
          <label className="mb-2 block text-sm font-medium">Thumbnail</label>

          <input
            type="file"
            accept="image/*"
            onChange={(event) =>
              setThumbnailFile(event.target.files?.[0] || null)
            }
            className="block w-full text-sm text-zinc-400"
          />
        </div>

        {/* Preview */}

        {thumbnailPreview && (
          <div>
            <p className="mb-2 text-sm text-zinc-400">Thumbnail preview</p>

            <img
              src={thumbnailPreview}
              alt="Thumbnail preview"
              className="aspect-video w-full rounded-xl object-cover"
            />
          </div>
        )}

        {/* Progress */}

        {loading && (
          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-zinc-400">Uploading...</span>

              <span>{uploadProgress}%</span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full bg-white transition-all"
                style={{
                  width: `${uploadProgress}%`,
                }}
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-white px-5 py-3 font-semibold text-black disabled:opacity-50"
        >
          {loading ? "Uploading..." : "Upload Video"}
        </button>
      </form>
    </div>
  );
}

export default UploadVideo;
