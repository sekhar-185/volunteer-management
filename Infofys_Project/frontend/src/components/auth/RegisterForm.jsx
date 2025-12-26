import { useState } from "react";
import api from "../../api/axios";
import { toast } from "react-toastify";

const RegisterForm = () => {
  const [role, setRole] = useState("VOLUNTEER");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await api.post("/user/register", {
        emailId: email,
        password: password,
        phone: phone,
        address: address,
        role: role,
      });

      toast.success("Account created successfully. Please login.");
    } catch (err) {
      toast.error(err.response?.data || "Registration failed");
    }
  };

  return (
    <form onSubmit={handleRegister} className="space-y-4">

      {/* Role Toggle */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setRole("VOLUNTEER")}
          className={`flex-1 py-2 rounded-lg ${
            role === "VOLUNTEER"
              ? "bg-blue-100 text-blue-600 font-semibold"
              : "border"
          }`}
        >
          Volunteer
        </button>

        <button
          type="button"
          onClick={() => setRole("ORGANIZER")}
          className={`flex-1 py-2 rounded-lg ${
            role === "ORGANIZER"
              ? "bg-green-100 text-green-600 font-semibold"
              : "border"
          }`}
        >
          Organizer
        </button>
      </div>

      <input
        type="email"
        placeholder="Email"
        className="w-full p-3 border rounded-lg focus:outline-none focus:border-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full p-3 border rounded-lg focus:outline-none focus:border-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Phone"
        className="w-full p-3 border rounded-lg focus:outline-none focus:border-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        onChange={(e) => setPhone(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Address"
        className="w-full p-3 border rounded-lg focus:outline-none focus:border-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        onChange={(e) => setAddress(e.target.value)}
        required
      />

      <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold">
        Create Account
      </button>
    </form>
  );
};

export default RegisterForm;
