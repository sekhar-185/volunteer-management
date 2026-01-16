import {
  Home,
  LayoutDashboard,
  User,
  LogOut,
  Calendar,
  CheckCircle,
  Clock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const VolunteerSidebar = ({
  activeTab,
  setActiveTab,
  collapsed,
  setCollapsed,
}) => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const tabs = [
    { key: "UPCOMING", label: "Upcoming", icon: Calendar },
    { key: "ONGOING", label: "Ongoing", icon: Clock },
    { key: "COMPLETED", label: "Completed", icon: CheckCircle },
    { key: "MY", label: "My Events", icon: LayoutDashboard },
  ];

  return (
    <div className="relative flex flex-col h-full px-3 py-4">
      {/* 🔘 COLLAPSE TOGGLE */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="
          absolute -right-3 top-5 z-50
          bg-white border shadow-md
          rounded-full p-1
          hover:bg-gray-100 transition
        "
      >
        {collapsed ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <ChevronLeft className="w-4 h-4" />
        )}
      </button>

      {/* HOME */}
      <button
        onClick={() => navigate("/")}
        className={`flex items-center gap-3 px-3 pt-6 rounded-xl transition
          ${collapsed ? "justify-center" : ""}
          hover:bg-gray-100`}
      >
        <Home className="w-5 h-5" />
        {!collapsed && "Home"}
      </button>

      {/* TABS */}
      <div className="mt-4 space-y-1">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.key;

          return (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`
                flex items-center gap-3 px-3 py-2 rounded-xl w-full transition
                ${collapsed ? "justify-center" : ""}
                ${
                  active
                    ? "bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow"
                    : "text-gray-600 hover:bg-gray-100"
                }
              `}
            >
              <Icon className="w-5 h-5" />
              {!collapsed && t.label}
            </button>
          );
        })}
      </div>

      {/* FOOTER */}
      <div className="mt-auto pt-6 border-t space-y-1">
        <button
          onClick={() => navigate("/profile")}
          className={`flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-100 transition
            ${collapsed ? "justify-center" : ""}`}
        >
          <User className="w-5 h-5" />
          {!collapsed && "Profile"}
        </button>

        <button
          onClick={logout}
          className={`flex items-center gap-3 px-3 py-2 rounded-xl text-red-600 hover:bg-red-50 transition
            ${collapsed ? "justify-center" : ""}`}
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && "Logout"}
        </button>
      </div>
    </div>
  );
};

export default VolunteerSidebar;
