import { FaSignOutAlt } from "react-icons/fa";
import { MdSpaceDashboard, MdSchool, MdLiveTv, MdPayment, MdPerson } from "react-icons/md";

const NAV = [
  { key: "home",     icon: MdSpaceDashboard, label: "Dashboard"    },
  { key: "courses",  icon: MdSchool,         label: "My Courses"   },
  { key: "live",     icon: MdLiveTv,         label: "Live Classes" },
  { key: "payments", icon: MdPayment,        label: "Payments"     },
  { key: "profile",  icon: MdPerson,         label: "Profile"      },
];

const UserSidebar = ({ activeTab, setActiveTab, onLogout }) => (
  <aside className="w-60 min-h-screen bg-white border-r p-4 flex flex-col flex-shrink-0">
    {/* Brand */}
    <div className="flex items-center gap-2 mb-6 px-2">
      <span className="text-emerald-600 font-bold text-lg">AlHuda LMS</span>
    </div>

    {/* Nav items */}
    <nav className="flex-1 space-y-1">
      {NAV.map(({ key, icon: Icon, label }) => (
        <button
          key={key}
          onClick={() => setActiveTab(key)}
          className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
            activeTab === key
              ? "bg-emerald-100 text-emerald-700"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          <Icon className="text-lg flex-shrink-0" />
          {label}
        </button>
      ))}
    </nav>

    {/* Logout */}
    <button
      onClick={onLogout}
      className="flex items-center gap-2 px-3 py-2 text-red-500 hover:bg-red-50 rounded-lg text-sm font-medium transition-colors"
    >
      <FaSignOutAlt /> Logout
    </button>
  </aside>
);

export default UserSidebar;
