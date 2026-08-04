import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useLocation, } from "react-router-dom";

import {clearAuthError,loginUser,} from "../features/auth/authSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  
  const from = location.state?.from?.pathname || '/';
  const { loading, error } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [formError, setFormError] = useState("");


const handleChange = (event) => {
  const { name, value } = event.target;

  setForm((previousForm) => ({
    ...previousForm,
    [name]: value,
  }));
};

useEffect(() => {
  dispatch(clearAuthError());

  return () => {
    dispatch(clearAuthError());
  };
}, [dispatch]);

const handleSubmit = async (event) => {
  event.preventDefault();

  setFormError("");

  if (!form.email.trim() || !form.password) {
  setFormError("Please enter your email/username and password.");
  return;
}

  try {
    await dispatch(
      loginUser({
        email: form.email?.trim(),
        username: form.email?.trim(),
        password: form.password,
      })
    ).unwrap();

    navigate(from, { replace: true });
  } catch {
    // Redux already contains the backend error.
  }
};






  return(
    <div className="mx-auto max-w-md">
      <h1 className="text-3xl font-bold">
        Login
      </h1>

      <p className="mt-2 text-zinc-400">
        Welcome back to VidTube.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-5 rounded-xl border border-zinc-800 bg-zinc-900 p-6"
      >
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium"
          >
            Email/Username
          </label>

          <input
            id="email"
            name="email"
            type="text"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 outline-none focus:border-red-500"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-2 block text-sm font-medium"
          >
            Password
          </label>

          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 outline-none focus:border-red-500"
          />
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
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-zinc-400">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="text-red-400 hover:text-red-300"
        >
          Register
        </Link>
      </p>
    </div>
  );

}

export default Login;