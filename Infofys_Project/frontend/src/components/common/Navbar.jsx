import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { User,LayoutDashboard,Home
  } from "lucide-react";

  import NotificationBell from "./NotificationBell";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="w-full flex justify-between items-center px-8 py-4 bg-white shadow">
      <h1 className="text-xl font-bold text-blue-600">
        VolunteerHub
      </h1>

      <div className="flex gap-6 items-center">
        <Link to="/" className="hover:text-blue-600 flex flex-col items-center"><Home className="h-5 w-5"/>Home</Link>


        {!user && (
          <>
            <Link to="/auth" className="hover:text-blue-600 flex flex-col items-center"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M480-120v-80h280v-560H480v-80h280q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H480Zm-80-160-55-58 102-102H120v-80h327L345-622l55-58 200 200-200 200Z"/></svg>Login</Link>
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
              <Link to="/organizer/dashboard"><LayoutDashboard className="h-5 w-5"/>Dashboard</Link>
            )}
            {user.role === "VOLUNTEER" && (
              <Link to="/volunteer/dashboard" className="flex flex-col items-center"> <LayoutDashboard className="h-5 w-5"/>Dashboard</Link>
            )}

            {/* {user.role === "VOLUNTEER" && (
                          <NotificationBell />
                        )}*/}

 <NotificationBell />
            <Link to="/profile" className="flex flex-col items-center gap-2"><User className="h-5 w-5"/>Profile</Link>



            <button
              onClick={logout}
              className="flex flex-col items-center"
            >
           <span className="material-symbols-outlined">
          logout
           </span>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
