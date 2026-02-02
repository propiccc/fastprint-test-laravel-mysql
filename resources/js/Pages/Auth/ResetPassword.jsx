import React, { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get("token");
  const email = params.get("email");

  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);

    axios
      .post("/api/v1/auth/reset-password", {
        token,
        email,
        password,
        password_confirmation: passwordConfirmation,
      })
      .then(() => {
        toast.success("Password updated successfully 🔐");
      })
      .catch((err) => {
        toast.error(err?.response?.data?.message || "Reset failed");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <Toaster position="top-right" />

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow">
        <h2 className="text-3xl font-bold text-center text-reka-primary-light">
          Reset Password
        </h2>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="password"
            placeholder="New password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-reka-primary-light"
          />

          <input
            type="password"
            placeholder="Confirm new password"
            value={passwordConfirmation}
            onChange={(e) => setPasswordConfirmation(e.target.value)}
            required
            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-reka-primary-light"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#3173C8] text-white py-3 rounded-lg hover:bg-[#285fa8] transition font-semibold"
          >
            {loading ? "Updating..." : "Reset Password"}
          </button>

          <div className="text-center text-sm pt-4">
            <Link to="/login" className="text-reka-primary-light font-semibold">
              ← Back to Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;
