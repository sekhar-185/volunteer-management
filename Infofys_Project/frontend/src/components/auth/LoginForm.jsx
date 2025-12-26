import { useState } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const LoginForm = ({onForgot}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/user/login", {
        emailId: email,
        password,
      });

      login({
        email: res.data.emailId,
        role: res.data.role,
        token: res.data.token,
      });
      console.log(res);

      toast.success("Login successful as "+`${res.data.role}`);
     if (res.data.role === "ORGANIZER") {
       navigate("/organizer/dashboard");
     } else {
       navigate("/volunteer/dashboard");
     }
    } catch (err) {
      toast.error(err.response?.data || "Invalid credentials");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="email"
        placeholder="Email"
        className="w-full p-3 border rounded-lg focus:outline-none focus:border-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 "
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <p
        onClick={onForgot}
        className="text-sm text-blue-600 text-center cursor-pointer flex items-center justify-end"
      >
        Forgot password?
      </p>


      <input
        type="password"
        placeholder="Password"
        className="w-full p-3 border rounded-lg focus:outline-none focus:border-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 "
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold">
        Sign In
      </button>
    </form>
  );
};

export default LoginForm;
