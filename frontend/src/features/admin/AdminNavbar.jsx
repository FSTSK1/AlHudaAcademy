import { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import { Search, Bell, LogOut, User, ChevronDown } from "lucide-react";

const PAGE_TITLES = {
  "/admin/dashboard":    "Dashboard",
  "/admin/courses":      "Manage Courses",
  "/admin/users":        "Manage Users",
  "/admin/payments":     "Manage Payments",
  "/admin/live-classes": "Live Classes",
};

const AdminNavbar = () => {
  const { user, logoutUser } = useUser();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const title = PAGE_TITLES[pathname] ?? "Admin Panel";

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target))
        setProfileOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = async () => {
    await logoutUser();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-100 shadow-sm">
      <div className="flex items-center justify-between h-16 px-4 md:px-6 gap-4">

        {/* Page title — left-padded on mobile to clear hamburger */}
        <h1 className="text-base font-bold text-gray-800 ml-12 md:ml-0 truncate">
          {title}
        </h1>

        {/* Right controls */}
        <div className="flex items-center gap-2 flex-shrink-0">

          {/* Search — desktop */}
          <div className="hidden md:flex items-center gap-2 bg-gray-50 border border-gray-200
            rounded-xl px-3 py-2 w-48 focus-within:border-emerald-400 focus-within:ring-2
            focus-within:ring-emerald-100 transition-all">
            <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent text-sm outline-none w-full text-gray-600 placeholder-gray-400"
            />
          </div>

          {/* Notification bell */}
          <button className="relative w-9 h-9 rounded-xl bg-gray-50 border border-gray-200
            flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
          </button>

          {/* Profile dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setProfileOpen(p => !p)}
              className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl
                hover:bg-gray-50 border border-transparent hover:border-gray-200
                transition-all duration-150"
            >
              <div className="w-8 h-8 rounded-full bg-emerald-700 flex items-center justify-center
                text-white font-bold text-sm flex-shrink-0">
                {user?.name?.[0]?.toUpperCase() ?? "A"}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-semibold text-gray-800 leading-tight">{user?.name ?? "Admin"}</p>
                <p className="text-[11px] text-gray-400 leading-tight capitalize">{user?.role}</p>
              </div>
              <ChevronDown className={`hidden sm:block w-3.5 h-3.5 text-gray-400 transition-transform duration-200
                ${profileOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown */}
            {profileOpen && (
              <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl
                border border-gray-100 overflow-hidden z-50">
                {/* User info */}
                <div className="px-4 py-3 border-b border-gray-50 bg-gray-50/50">
                  <p className="text-sm font-semibold text-gray-800">{user?.name}</p>
                  <p className="text-xs text-gray-400 truncate">{user?.email}</p>
                  <span className="inline-block mt-1 text-[10px] font-semibold bg-emerald-100
                    text-emerald-700 px-2 py-0.5 rounded-full capitalize">
                    {user?.role}
                  </span>
                </div>

                <div className="py-1">
                  <button
                    onClick={() => { setProfileOpen(false); navigate("/admin/dashboard"); }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700
                      hover:bg-gray-50 transition-colors"
                  >
                    <User className="w-4 h-4 text-gray-400" />
                    Profile
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600
                      hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;
