import { useState } from "react";
import Navbar from "../common/Navbar";

const VolunteerLayout = ({ sidebar, children }) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 🔝 STICKY NAVBAR */}
      <div className="sticky top-0 z-50">
        <Navbar />

      </div>


      <div className="flex">
        {/* SIDEBAR */}
        <aside
          className={`
            fixed top-[64px] left-0 bottom-0 bg-white border-r shadow-sm
            transition-all duration-300
            ${collapsed ? "w-20" : "w-64"}
          `}
        >
          {sidebar({ collapsed, setCollapsed })}
        </aside>

        {/* MAIN */}
        <main
          className={`
            transition-all duration-300
            ${collapsed ? "ml-20" : "ml-64"}
            w-full px-8 py-6 bg-gradient-to-br from-gray-50 via-slate-50 to-indigo-50 bg-[url('/images/img_2.png')]  bg-center bg-cover
          `}
        >
          {children}

        </main>
      </div>
    </div>
  );
};

export default VolunteerLayout;
