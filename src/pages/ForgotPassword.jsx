import React, { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";
import { AuthContext } from "../context/AuthContext";
import MyContainer from "../components/MyContainer";


const ForgotPassword = () => {
  const { sendPassResetEmailFunc, setLoading } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState(location.state?.email || "");

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter an email address.");
      return;
    }

    try {
      await sendPassResetEmailFunc(email);
      toast.success("Password reset email sent. Check your inbox.");
      setLoading(false);

    window.open("https://mail.google.com", "_blank");
    } catch (error) {
      toast.error(error.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-20px)] flex items-center justify-center bg-gradient-to-br from-[#FF9F43] via-[#FF6B9D] to-[#00CEC9] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute w-72 h-72 bg-purple-400/30 rounded-full blur-xl top-10 left-10 animate-pulse"></div>
        <div className="absolute w-72 h-72 bg-blue-400/30 rounded-full blur-xl bottom-10 right-10 animate-pulse"></div>
      </div>

      <MyContainer>
        <div className="relative z-10 flex flex-col items-center justify-between gap-10 p-8 lg:p-10 text-white">
          <div className="text-center">
            <h1 className="text-3xl font-extrabold drop-shadow-lg">
              Reset Your Password
            </h1>
            <p className="mt-3 text-md text-white/80 leading-relaxed">
              Enter your email to receive a password reset link.
            </p>
          </div>

          <div className="w-full max-w-md backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-6">
            <form onSubmit={handleResetPassword} className="space-y-5">
              <h2 className="text-2xl font-semibold mb-2 text-center text-white">
                Forgot Password
              </h2>

              <div>
                <label className="block text-sm mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <button type="submit" className="my-btn">
                Reset Password
              </button>
            </form>
          </div>
        </div>
      </MyContainer>
    </div>
  );
};

export default ForgotPassword;