import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import ImgRegister from "../../Asset/img-login.png";

function Register() {
const navigate = useNavigate();
const [loading, setLoading] = useState(false);
const [Errors, setErrors] = useState(null);
const [Data, setData] = useState({
username: "",
email: "",
password: "",
password_confirmation: "",
});

const HandleChange = (e) => {
var value = e.target.value;
var key = e.target.name;
setData((e) => ({
...e,
[key]: value,
}));
};

const Register = async (e) => {
if (loading) {
const loadingToast = toast.loading("Wait The Process !!!");
setTimeout(() => {
toast.dismiss(loadingToast);
}, 2500);
return;
}

e.preventDefault();
setLoading(true);
setErrors(null);

const formData = new FormData();
formData.append("email", Data.email);
formData.append("username", Data.username);
formData.append("password", Data.password);
formData.append("password_confirmation", Data.password_confirmation);

axios
.post("/api/v1/auth/register", formData)
.then((res) => {
toast.success("Register success!");
setTimeout(() => {
window.location.href = "/login";
}, 1000);
})
.catch((err) => {
setLoading(false);
if (err.response?.data?.res.code == 422) {
setErrors(err?.response?.data?.data.errors);
} else {
toast.error(err?.response?.data?.message || "Register failed");
}
})
.finally(() => {
setLoading(false);
});
};

const ComLoading = () => {
return (
<div role="status">
    <svg aria-hidden="true" className="inline w-6 h-6 mr-2 text-white animate-spin fill-white" viewBox="0 0 100 101"
        fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M100 50.5908C100 78.2051 77.6142 100.591
            50 100.591C22.3858 100.591 0 78.2051
            0 50.5908C0 22.9766 22.3858 0.59082
            50 0.59082C77.6142 0.59082 100 22.9766
            100 50.5908ZM9.08144 50.5908C9.08144 73.1895
            27.4013 91.5094 50 91.5094C72.5987 91.5094
            90.9186 73.1895 90.9186 50.5908C90.9186
            27.9921 72.5987 9.67226 50 9.67226C27.4013
            9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
        <path d="M93.9676 39.0409C96.393 38.4038
            97.8624 35.9116 97.0079 33.5539C95.2932
            28.8227 92.871 24.3692 89.8167 20.348C85.8452
            15.1192 80.8826 10.7238 75.2124 7.41289C69.5422
            4.10194 63.2754 1.94025 56.7698 1.05124C51.7666
            0.367541 46.6976 0.446843 41.7345 1.27873C39.2613
            1.69328 37.813 4.19778 38.4501 6.62326C39.0873
            9.04874 41.5694 10.4717 44.0505 10.1071C47.8511
            9.54855 51.7191 9.52689 55.5402 10.0491C60.8642
            10.7766 65.9928 12.5457 70.6331 15.2552C75.2735
            17.9648 79.3347 21.5619 82.5849 25.841C84.9175
            28.9121 86.7997 32.2913 88.1811 35.8758C89.083
            38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
    </svg>
</div>
);
};

return (
<div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
    <Toaster position="top-right" />



    {/* Right Side */}
    <div className="flex flex-col justify-center items-center bg-gray-50 px-6 py-10">
        <div className="w-full max-w-md space-y-6">

            <h2 className="text-center text-6xl font-bold text-reka-primary-light">
                ReKa<span className="text-yellow-400">.</span>
                <span className="text-reka-primary-light">id</span>
            </h2>
            <h3 className="text-center text-xl font-semibold text-gray-700">
                Create your account
            </h3>

            <form onSubmit={Register} className="mt-6 space-y-4">
                <div className="space-y-4">
                    <input type="text" name="username" value={Data.username} onChange={HandleChange}
                        placeholder="Username"
                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-reka-primary-light focus:outline-none text-sm"
                        required />

                    <input type="email" name="email" value={Data.email} onChange={HandleChange} placeholder="Email"
                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-reka-primary-light focus:outline-none text-sm"
                        required />


                    <input type="password" name="password" value={Data.password} onChange={HandleChange}
                        placeholder="Password"
                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-reka-primary-light focus:outline-none text-sm"
                        required />



                    <input type="password" name="password_confirmation" value={Data.password_confirmation}
                        onChange={HandleChange} placeholder="Confirm Password"
                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-reka-primary-light focus:outline-none text-sm"
                        required />
                </div>

                <button type="submit" disabled={loading}
                    className="w-full bg-[#3173C8] text-white py-3 rounded-lg hover:bg-[#285fa8] transition font-semibold flex justify-center items-center">
                    {loading ?
                    <ComLoading /> : "Continue"}
                </button>

                <p className="text-sm text-center mt-6 text-gray-600">
                    Already have an account?{" "}
                    <Link to="/login" className="text-reka-primary-light font-semibold">
                    Login
                    </Link>
                </p>

                <div className="flex justify-center pt-4 border-t border-gray-200 w-full">
                    <Link
                        to="/"
                        className="text-reka-primary-light font-semibold hover:underline flex items-center gap-2"
                    >
                        <span>←</span> Back to Home
                    </Link>
                </div>
            </form>
        </div>
    </div>

        {/* Left Side */}
    <div className="hidden md:flex flex-col items-center bg-reka-primary-light text-white px-10 pt-10">
        <img src={ImgRegister} alt="Login Illustration" className="w-[600px] mb-8 drop-shadow-2xl" />
        <h1 className="text-3xl font-extrabold text-center">
            Welcome, ready to empower your <br /> career journey with <span className="font-bold">ReKa.id</span>
        </h1>
    </div>
</div>
);
}

export default Register;
