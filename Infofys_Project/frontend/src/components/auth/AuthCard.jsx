import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import ResetPasswordForm from "./ResetPasswordForm";

const AuthCard = ({ mode, setMode }) => {
  return (
    <div className="bg-white w-[420px] rounded-2xl shadow-xl p-8 transition-all">

      {/* Logo */}
      <div className="flex justify-center mb-4">
        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-white font-bold ">
        <svg xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="#0000F5"><path d="M680-280q25 0 42.5-17.5T740-340q0-25-17.5-42.5T680-400q-25 0-42.5 17.5T620-340q0 25 17.5 42.5T680-280Zm0 120q31 0 57-14.5t42-38.5q-22-13-47-20t-52-7q-27 0-52 7t-47 20q16 24 42 38.5t57 14.5ZM480-80q-139-35-229.5-159.5T160-516v-244l320-120 320 120v227q-19-8-39-14.5t-41-9.5v-147l-240-90-240 90v188q0 47 12.5 94t35 89.5Q310-290 342-254t71 60q11 32 29 61t41 52q-1 0-1.5.5t-1.5.5Zm200 0q-83 0-141.5-58.5T480-280q0-83 58.5-141.5T680-480q83 0 141.5 58.5T880-280q0 83-58.5 141.5T680-80ZM480-494Z"/></svg>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-center">
        {mode === "login" && "Welcome Back"}
        {mode === "register" && "Create Account"}
        {mode === "reset" && "Reset Password"}
      </h2>

      <p className="text-gray-500 text-center mb-6">
        {mode === "login" && "Sign in to continue your journey"}
        {mode === "register" && "Join our community"}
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
