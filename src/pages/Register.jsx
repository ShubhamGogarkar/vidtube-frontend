import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

import { clearAuthError, registerUser } from "../features/auth/authSlice";
import {
  MAX_THUMBNAIL_SIZE,
  ALLOWED_THUMBNAIL_TYPES,
} from "../utils/fileValidation";

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
  });

  const [avatar, setAvatar] = useState(null);
  const [coverImage, setCoverImage] = useState(null);

  const [avatarPreview, setAvatarPreview] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);

  const [formError, setFormError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  };

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0] || null;

    setFormError("");

    if (!file) {
      setAvatar(null);
      return;
    }

    if (!ALLOWED_THUMBNAIL_TYPES.includes(file.type)) {
      setAvatar(null);
      setFormError("Only JPG, PNG, and WebP avatars are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_THUMBNAIL_SIZE) {
      setAvatar(null);
      setFormError("Avatar must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    setAvatar(file);
  };

  const handleCoverChange = (event) => {
    const file = event.target.files?.[0] || null;

    setFormError("");

    if (!file) {
      setCoverImage(null);
      return;
    }

    if (!ALLOWED_THUMBNAIL_TYPES.includes(file.type)) {
      setCoverImage(null);
      setFormError("Only JPG, PNG, and WebP cover images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_THUMBNAIL_SIZE) {
      setCoverImage(null);
      setFormError("Cover image must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    setCoverImage(file);
  };

  useEffect(() => {
    if (!avatar) {
      setAvatarPreview(null);
      return;
    }

    const previewUrl = URL.createObjectURL(avatar);

    setAvatarPreview(previewUrl);

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [avatar]);

  useEffect(() => {
    if (!coverImage) {
      setCoverPreview(null);
      return;
    }

    const previewUrl = URL.createObjectURL(coverImage);

    setCoverPreview(previewUrl);

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [coverImage]);

  useEffect(() => {
    dispatch(clearAuthError());

    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setFormError("");

    if (
      !form.fullName.trim() ||
      !form.username.trim() ||
      !form.email.trim() ||
      !form.password
    ) {
      setFormError("Please fill in all required fields.");
      return;
    }

    if (!avatar) {
      setFormError("Avatar is required.");
      return;
    }

    const formData = new FormData();

    formData.append("fullName", form.fullName.trim());
    formData.append("username", form.username.trim());
    formData.append("email", form.email.trim());
    formData.append("password", form.password);
    formData.append("avatar", avatar);

    if (coverImage) {
      formData.append("coverImage", coverImage);
    }

    try {
      await dispatch(registerUser(formData)).unwrap();

      navigate("/login");
    } catch {}
  };

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="text-3xl font-bold">Create account</h1>

      <p className="mt-2 text-zinc-400">Create your VidTube account.</p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-5 rounded-xl border border-zinc-800 bg-zinc-900 p-6"
      >
        <div>
          <label htmlFor="fullName" className="mb-2 block text-sm font-medium">
            Full name
          </label>

          <input
            id="fullName"
            name="fullName"
            type="text"
            value={form.fullName}
            onChange={handleChange}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 outline-none focus:border-red-500"
          />
        </div>

        <div>
          <label htmlFor="username" className="mb-2 block text-sm font-medium">
            Username
          </label>

          <input
            id="username"
            name="username"
            type="text"
            value={form.username}
            onChange={handleChange}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 outline-none focus:border-red-500"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
            Email
          </label>

          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 outline-none focus:border-red-500"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-medium">
            Password
          </label>

          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 outline-none focus:border-red-500"
          />
        </div>

        <div>
          <label htmlFor="avatar" className="mb-2 block text-sm font-medium">
            Avatar *
          </label>

          <input
            id="avatar"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleAvatarChange}
            className="block w-full text-sm text-zinc-400"
          />

          {avatarPreview && (
            <img
              src={avatarPreview}
              alt="Avatar preview"
              className="mt-3 h-24 w-24 rounded-full object-cover"
            />
          )}
        </div>

        <div>
          <label
            htmlFor="coverImage"
            className="mb-2 block text-sm font-medium"
          >
            Cover image (optional)
          </label>

          <input
            id="coverImage"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleCoverChange}
            className="block w-full text-sm text-zinc-400"
          />

          {coverPreview && (
            <img
              src={coverPreview}
              alt="Cover preview"
              className="mt-3 h-36 w-full rounded-lg object-cover"
            />
          )}
        </div>

        {(formError || error) && (
          <p className="rounded-lg border border-red-900 bg-red-950/50 p-3 text-sm text-red-300">
            {formError || error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-red-600 px-4 py-2.5 font-medium hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-zinc-400">
        Already have an account?{" "}
        <Link to="/login" className="text-red-400 hover:text-red-300">
          Login
        </Link>
      </p>
    </div>
  );
}

export default Register;
