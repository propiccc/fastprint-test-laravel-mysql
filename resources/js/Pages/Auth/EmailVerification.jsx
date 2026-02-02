import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import ImgRegister from "../../Asset/img-login.png";

function VerifyEmail() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) {
      toast.loading("Please wait...");
      return;
    }

    setLoading(true);

    axios
      .post("/api/v1/auth/send-verification", { email })
      .then(() => {
        toast.success("Verification email sent! Check your inbox 📩");
      })
      .catch((err) => {
        toast.error(err?.response?.data?.message || "Failed to send verification");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      <Toaster position="top-right" />

      {/* Right Side */}
      <div className="flex flex-col justify-center items-center bg-gray-50 px-6 py-10">
        <div className="w-full max-w-md space-y-6">

          <h2 className="text-center text-6xl font-bold text-reka-primary-light">
            ReKa<span className="text-yellow-400">.</span>id
          </h2>

          <h3 className="text-center text-xl font-semibold text-gray-700">
            Verify your email
          </h3>

          <p className="text-center text-sm text-gray-500">
            We’ll send a verification link to your email
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-reka-primary-light focus:outline-none text-sm"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#3173C8] text-white py-3 rounded-lg hover:bg-[#285fa8] transition font-semibold"
            >
              {loading ? "Sending..." : "Send Verification"}
            </button>

            <p className="text-sm text-center mt-6 text-gray-600">
              Already verified?{" "}
              <Link to="/login" className="text-reka-primary-light font-semibold">
                Login
              </Link>
            </p>

            <div className="flex justify-center pt-4 border-t border-gray-200">
              <Link
                to="/"
                className="text-reka-primary-light font-semibold hover:underline flex items-center gap-2"
              >
                ← Back to Home
              </Link>
            </div>
          </form>
        </div>
      </div>

      {/* Left Side */}
      <div className="hidden md:flex flex-col items-center bg-reka-primary-light text-white px-10 pt-10">
        <img src={ImgRegister} alt="Illustration" className="w-[600px] mb-8 drop-shadow-2xl" />
        <h1 className="text-3xl font-extrabold text-center">
          Secure your journey with <span className="font-bold">ReKa.id</span>
        </h1>
      </div>
    </div>
  );
}

export default VerifyEmail;
