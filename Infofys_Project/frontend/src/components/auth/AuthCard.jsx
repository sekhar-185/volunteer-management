import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import ResetPasswordForm from "./ResetPasswordForm";

const AuthCard = ({ mode, setMode }) => {
  return (
    <div className="bg-white w-[420px] rounded-2xl shadow-xl p-8 transition-all">

      {/* Logo */}
      <div className="flex justify-center mb-4">
        <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">
          ❤
        </div>
      </div>

      <h2 className="text-2xl font-bold text-center">
        {mode === "login" && "Welcome Back"}
        {mode === "register" && "Create Account"}
        {mode === "reset" && "Reset Password"}
      </h2>

      <p className="text-gray-500 text-center mb-6">
        {mode === "login" && "Sign in to continue your journey"}
        {mode === "register" && "Join our community of changemakers"}
        {mode === "reset" && "Update your password securely"}
      </p>

      {/* Toggle only for Login/Register */}
      {mode !== "reset" && (
        <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setMode("login")}
            className={`flex-1 py-2 rounded-lg ${
              mode === "login"
                ? "bg-white shadow text-blue-600"
                : "text-gray-500"
            }`}
          >
            Sign In
          </button>

          <button
            onClick={() => setMode("register")}
            className={`flex-1 py-2 rounded-lg ${
              mode === "register"
                ? "bg-white shadow text-blue-600"
                : "text-gray-500"
            }`}
          >
            Sign Up
          </button>
        </div>
      )}

      {/* Forms */}
      {mode === "login" && (
        <LoginForm onForgot={() => setMode("reset")} />
      )}

      {mode === "register" && (
        <RegisterForm onLogin={() => setMode("login")} />
      )}

      {mode === "reset" && (
        <ResetPasswordForm onBackToLogin={() => setMode("login")} />
      )}

    </div>
  );
};

export default AuthCard;
