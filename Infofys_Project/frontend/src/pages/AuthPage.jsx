import { useState } from "react";
import AuthCard from "../components/auth/AuthCard";

const AuthPage = () => {
  const [mode, setMode] = useState("login"); // login | register

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-50 bg-[url('/images/img_5.png')] bg-center bg-cover">
      <AuthCard mode={mode} setMode={setMode} />


    </div>
  );
};

export default AuthPage;
