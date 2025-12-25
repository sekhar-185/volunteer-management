import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="w-full flex justify-between items-center px-8 py-4 bg-white shadow">
      <h1 className="text-xl font-bold text-blue-600">
        VolunteerHub
      </h1>

      <div className="flex gap-6 items-center">
        <Link to="/" className="hover:text-blue-600">Home</Link>


        {!user && (
          <>
            <Link to="/auth" className="hover:text-blue-600">Login</Link>
            <Link
              to="/auth"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Get Started
            </Link>
          </>
        )}

        {user && (
          <>
            {user.role === "ORGANIZER" && (
              <Link to="/organizer/dashboard">Dashboard</Link>
            )}
            {user.role === "VOLUNTEER" && (
              <Link to="/volunteer/dashboard">Dashboard</Link>
            )}
            <Link to="/profile">Profile</Link>

            <button
              onClick={logout}
              className="text-red-600"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
