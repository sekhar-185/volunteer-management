import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  User,
  LayoutDashboard,
  Home,
  LogOut
} from "lucide-react";
import NotificationBell from "./NotificationBell";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav
      className="
        sticky top-0 z-50
        w-full h-16
        flex items-center justify-between
        px-8 py-10
        bg-white/70 backdrop-blur-xl
        border-b border-white/40
        shadow-[0_10px_30px_rgba(0,0,0,0.08)]
      "
    >
      {/* LOGO */}
      <Link to="/" className="flex items-center gap-2">
        <span className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-emerald-600 bg-clip-text text-transparent">
          VolunteerHub
        </span>
      </Link>

      {/* RIGHT ACTIONS */}
      <div className="flex items-center gap-6 text-sm font-medium">
        <Link
          to="/"
          className="flex items-center gap-1 text-gray-600 hover:text-indigo-600 transition"
        >
          <Home className="w-4 h-4" />
          Home
        </Link>

        {!user && (
          <>
            <Link
              to="/auth"
              className="text-gray-600 hover:text-indigo-600 transition"
            >
              Login
            </Link>

            <Link
              to="/auth"
              className="
                px-4 py-2 rounded-xl text-white font-semibold
                bg-gradient-to-r from-indigo-600 to-emerald-600
                hover:from-indigo-700 hover:to-emerald-700
                shadow-md hover:shadow-lg transition
              "
            >
              Get Started
            </Link>
          </>
        )}

        {user && (
          <>
            <Link
              to={
                user.role === "ORGANIZER"
                  ? "/organizer/dashboard"
                  : "/volunteer/dashboard"
              }
              className="flex items-center gap-1 text-gray-600 hover:text-indigo-600"
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </Link>

            <NotificationBell />

            <Link
              to="/profile"
              className="flex items-center gap-1 text-gray-600 hover:text-indigo-600"
            >
              <User className="w-4 h-4" />
              Profile
            </Link>

            <button
              onClick={logout}
              className="
                flex items-center gap-1 text-red-600
                hover:text-red-700 transition
              "
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
