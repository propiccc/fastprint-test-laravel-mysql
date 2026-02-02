import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);

    axios
      .post("/api/v1/auth/forgot-password", { email })
      .then(() => {
        toast.success("Reset link sent! Check your email 📩");
      })
      .catch((err) => {
        toast.error(err?.response?.data?.message || "Failed to send reset link");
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
          Forgot Password
        </h2>

        <p className="text-sm text-center text-gray-500 mt-2">
          Enter your email and we’ll send a reset link
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-reka-primary-light focus:outline-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#3173C8] text-white py-3 rounded-lg hover:bg-[#285fa8] transition font-semibold"
          >
            {loading ? "Sending..." : "Send Reset Link"}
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

export default ForgotPassword;
