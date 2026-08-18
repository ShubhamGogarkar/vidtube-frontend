import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchCurrentUser } from "../features/auth/authSlice";
import {
  updateAccountApi,
  changePasswordApi,
  updateAvatarApi,
  updateCoverImageApi,
} from "../api/auth.api";

import {
  MAX_THUMBNAIL_SIZE,
  ALLOWED_THUMBNAIL_TYPES,
} from "../utils/fileValidation";

function Settings() {
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);

  return (
    <div className="mx-auto max-w-3xl space-y-8 p-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>

        <p className="mt-2 text-zinc-400">Manage your account and profile.</p>
      </div>

      <AccountForm user={user} onSuccess={() => dispatch(fetchCurrentUser())} />

      <PasswordForm />

      <AvatarForm onSuccess={() => dispatch(fetchCurrentUser())} />

      <CoverForm onSuccess={() => dispatch(fetchCurrentUser())} />
    </div>
  );
}

function AccountForm({ user, onSuccess }) {
  const [fullName, setFullName] = useState(user?.fullName || "");

  const [email, setEmail] = useState(user?.email || "");

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setError("");

    try {
      setLoading(true);

      await updateAccountApi(fullName.trim(), email.trim());

      await onSuccess();

      setMessage("Account updated successfully.");
    } catch (error) {
      setError(error.response?.data?.message || "Unable to update account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-2xl border border-zinc-800 p-6">
      <h2 className="mb-5 text-xl font-semibold">Account</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          placeholder="Full name"
          className="w-full rounded-xl border border-zinc-800 bg-zinc-900 p-3 outline-none"
        />

        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email"
          className="w-full rounded-xl border border-zinc-800 bg-zinc-900 p-3 outline-none"
        />

        <FormMessage message={message} error={error} />

        <SubmitButton loading={loading} text="Save Account" />
      </form>
    </section>
  );
}

function PasswordForm() {
  const [oldPassword, setOldPassword] = useState("");

  const [newPassword, setNewPassword] = useState("");

  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setError("");

    if (newPassword !== confirmNewPassword) {
      setError("New passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await changePasswordApi(oldPassword, newPassword);

      setOldPassword("");
      setNewPassword("");
      setConfirmNewPassword("");

      setMessage("Password changed successfully.");
    } catch (error) {
      setError(error.response?.data?.message || "Unable to change password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-2xl border border-zinc-800 p-6">
      <h2 className="mb-5 text-xl font-semibold">Password</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="password"
          value={oldPassword}
          onChange={(event) => setOldPassword(event.target.value)}
          placeholder="Current password"
          className="w-full rounded-xl border border-zinc-800 bg-zinc-900 p-3 outline-none"
        />

        <input
          type="password"
          value={newPassword}
          onChange={(event) => setNewPassword(event.target.value)}
          placeholder="New password"
          className="w-full rounded-xl border border-zinc-800 bg-zinc-900 p-3 outline-none"
        />

        <input
          type="password"
          value={confirmNewPassword}
          onChange={(event) => setConfirmNewPassword(event.target.value)}
          placeholder="Confirm new password"
          className="w-full rounded-xl border border-zinc-800 bg-zinc-900 p-3 outline-none"
        />

        <FormMessage message={message} error={error} />

        <SubmitButton loading={loading} text="Change Password" />
      </form>
    </section>
  );
}

function AvatarForm({ onSuccess }) {
  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");

  const [error, setError] = useState("");

  const handleAvatarChange = (event) => {
    const avatar = event.target.files?.[0] || null;

    setFormError("");

    if (!file) {
      setFile(null);
      return;
    }

    if (!ALLOWED_THUMBNAIL_TYPES.includes(avatar.type)) {
      setFile(null);
      setFormError("Only JPG, PNG, and WebP avatars are allowed.");
      event.target.value = "";
      return;
    }

    if (avatar.size > MAX_THUMBNAIL_SIZE) {
      setFile(null);
      setFormError("Avatar must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    setFile(avatar);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setFormError("");

    if (!file) {
      setFormError("Please select an avatar.");
      return;
    }

    try {
      setLoading(true);

      await updateAvatarApi(file);

      await onSuccess();

      setFile(null);

      event.target.reset();

      setMessage("Avatar updated successfully.");
    } catch (error) {
      setError(error.response?.data?.message || "Unable to update avatar.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-2xl border border-zinc-800 p-6">
      <h2 className="mb-5 text-xl font-semibold">Avatar</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleAvatarChange}
          className="block w-full text-sm text-zinc-400"
        />

        <FormMessage message={message} error={error} />

        <SubmitButton loading={loading} text="Update Avatar" />
      </form>
    </section>
  );
}

function CoverForm({ onSuccess }) {
  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");

  const [error, setError] = useState("");

  const handleCoverChange = (event) => {
    const cover = event.target.files?.[0] || null;

    setError("");

    if (!file) {
      setFile(null);
      return;
    }

    if (!ALLOWED_THUMBNAIL_TYPES.includes(cover.type)) {
      setFile(null);
      setError("Only JPG, PNG, and WebP covers are allowed.");
      event.target.value = "";
      return;
    }

    if (cover.size > MAX_THUMBNAIL_SIZE) {
      setFile(null);
      setError("Cover must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    setFile(cover);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setError("");

    if (!file) {
      setError("Please select a cover image.");
      return;
    }

    try {
      setLoading(true);

      await updateCoverImageApi(file);

      await onSuccess();

      setFile(null);

      event.target.reset();

      setMessage("Cover image updated successfully.");
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to update cover image.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-2xl border border-zinc-800 p-6">
      <h2 className="mb-5 text-xl font-semibold">Cover Image</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleCoverChange}
          className="block w-full text-sm text-zinc-400"
        />

        <FormMessage message={message} error={error} />

        <SubmitButton loading={loading} text="Update Cover" />
      </form>
    </section>
  );
}

function FormMessage({ message, error }) {
  return (
    <>
      {message && <p className="text-sm text-green-400">{message}</p>}

      {error && <p className="text-sm text-red-400">{error}</p>}
    </>
  );
}

function SubmitButton({ loading, text }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="rounded-xl bg-white px-5 py-3 font-semibold text-black disabled:opacity-50"
    >
      {loading ? "Saving..." : text}
    </button>
  );
}

export default Settings;
