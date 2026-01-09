import { useEffect, useState } from "react";
import { Bell, CheckCircle } from "lucide-react";
import {
  getMyNotifications,
  markNotificationRead,
} from "../../api/notificationApi";

const NotificationBell = () => {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const load = async () => {
    const data = await getMyNotifications();
    setNotifications(data || []);
  };

  useEffect(() => {
    load();
  }, []);

  const handleRead = async (id) => {
    await markNotificationRead(id);
    load();
  };

  return (
    <div className="relative">
      {/* 🔔 Bell */}
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 rounded-full hover:bg-gray-100 transition"
      >
        <Bell className="w-6 h-6 text-gray-700 " />

        {unreadCount > 0 && (
          <span className="
            absolute -top-1 -right-1
            bg-gradient-to-r from-red-500 to-orange-500
            text-white text-[11px] font-bold
            px-2 py-[1px]
            rounded-full
            shadow-md
          ">
            {unreadCount}
          </span>
        )}
      </button>
      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full
                             bg-red-500 animate-ping opacity-75" />
                                {/* Solid Dot */}
                                  {/* <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full
                                                    bg-red-600 border-2 border-white" />*/}

      {/* 🔔 DROPDOWN */}
      {open && (
        <div
          className="
            absolute right-0 mt-4 w-[360px] z-50
            rounded-2xl overflow-hidden
            backdrop-blur-xl bg-white/80
            shadow-[0_30px_60px_rgba(0,0,0,0.18)]
            border border-white/60
            animate-fadeIn
          "
        >
          {/* HEADER */}
          <div className="
            px-5 py-4 font-semibold
            bg-gradient-to-r from-indigo-500 to-sky-500
            text-white
          ">
            Notifications
          </div>

          {/* BODY */}
          <div className="max-h-[380px] overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-gray-500 text-sm">
                🎉 No new notifications
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => handleRead(n.id)}
                  className={`
                    px-5 py-4 cursor-pointer border-b
                    transition
                    ${
                      n.isRead
                        ? "bg-white hover:bg-gray-50"
                        : "bg-blue-50 hover:bg-blue-100"
                    }
                  `}
                >
                  <div className="flex items-start gap-3">
                    {!n.isRead ? (
                      <span className="
                        mt-1 w-2 h-2 rounded-full
                        bg-blue-500
                        animate-pulse
                      " />
                    ) : (
                      <CheckCircle className="w-4 h-4 text-green-500 mt-1" />
                    )}

                    <div>
                      <p className="text-sm text-gray-800 leading-snug">
                        {n.message}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(n.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
