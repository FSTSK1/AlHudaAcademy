import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import {
  LayoutDashboard, BookOpen, Users, CreditCard,
  Video, LogOut, Menu, X, ChevronLeft,
} from "lucide-react";
import { FaMosque } from "react-icons/fa";

const NAV = [
  { to: "/admin/dashboard",    icon: LayoutDashboard, label: "Dashboard"    },
  { to: "/admin/courses",      icon: BookOpen,        label: "Courses"      },
  { to: "/admin/users",        icon: Users,           label: "Users"        },
  { to: "/admin/payments",     icon: CreditCard,      label: "Payments"     },
  { to: "/admin/live-classes", icon: Video,           label: "Live Classes" },
];

// ── NavItem — defined at module level to prevent remount ──
const NavItem = ({ to, icon: Icon, label, collapsed, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    title={collapsed ? label : undefined}
    className={({ isActive }) =>
      `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 group relative
      ${collapsed ? "justify-center" : ""}
      ${isActive
        ? "bg-white/15 text-white"
        : "text-emerald-200/70 hover:bg-white/10 hover:text-white"
      }`
    }
  >
    {({ isActive }) => (
      <>
        {/* Active left bar */}
        {isActive && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-amber-400 rounded-r-full" />
        )}
        <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? "text-amber-400" : ""}`} />
        {!collapsed && (
          <span className="text-sm font-medium leading-none">{label}</span>
        )}
        {isActive && !collapsed && (
          <span className="ml-auto w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
        )}
      </>
    )}
  </NavLink>
);

// ── Inner layout — defined at module level ────────────────
const SidebarContent = ({ collapsed, user, onNavClick, onLogout }) => (
  <div className="flex flex-col h-full select-none">

    {/* Logo */}
    <div className={`flex items-center gap-3 px-4 py-5 border-b border-white/10 flex-shrink-0
      ${collapsed ? "justify-center px-2" : ""}`}>
      <div className="w-9 h-9 rounded-xl bg-amber-400 flex items-center justify-center flex-shrink-0 shadow-md">
        <FaMosque className="text-emerald-900 text-base" />
      </div>
      {!collapsed && (
        <div className="overflow-hidden">
          <p className="text-white font-bold text-sm leading-tight">AlHuda</p>
          <p className="text-emerald-300 text-[11px]">Admin Panel</p>
        </div>
      )}
    </div>

    {/* Nav links */}
    <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
      {!collapsed && (
        <p className="text-emerald-400/50 text-[10px] font-semibold uppercase tracking-widest px-3 mb-2">
          Main Menu
        </p>
      )}
      {NAV.map(item => (
        <NavItem key={item.to} {...item} collapsed={collapsed} onClick={onNavClick} />
      ))}
    </nav>

    {/* User + Logout */}
    <div className={`px-2 pb-4 pt-3 border-t border-white/10 space-y-1 flex-shrink-0`}>
      {/* {!collapsed && (
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/[0.07] mb-2">
          <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center
            text-emerald-900 font-bold text-sm flex-shrink-0">
            {user?.name?.[0]?.toUpperCase() ?? "A"}
          </div>
          <div className="overflow-hidden min-w-0">
            <p className="text-white text-xs font-semibold truncate">{user?.name ?? "Admin"}</p>
            <p className="text-emerald-300/60 text-[10px] truncate">{user?.email}</p>
          </div>
        </div>
      )} */}

      <button
        onClick={onLogout}
        title={collapsed ? "Logout" : undefined}
        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
          text-red-300/80 hover:bg-red-500/20 hover:text-red-200
          transition-all duration-150 ${collapsed ? "justify-center" : ""}`}
      >
        <LogOut className="w-5 h-5 flex-shrink-0" />
        {!collapsed && <span className="text-sm font-medium">Logout</span>}
      </button>
    </div>
  </div>
);

// ── Main component ────────────────────────────────────────
const AdminSidebar = () => {
  const { user, logoutUser } = useUser();
  const navigate = useNavigate();
  const [collapsed,   setCollapsed]   = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);

  const handleLogout = async () => {
    await logoutUser();
    navigate("/");
  };

  const sidebarStyle = {
    background: "linear-gradient(180deg,#064e3b 0%,#065f46 55%,#047857 100%)",
  };

  return (
    <>
      {/* ── Desktop ── */}
      <aside
        style={sidebarStyle}
        className={`hidden md:flex flex-col flex-shrink-0 relative
          transition-[width] duration-300 ease-in-out overflow-hidden
          ${collapsed ? "w-[68px]" : "w-60"}`}
      >
        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(p => !p)}
          className="absolute -right-0.5 top-[22px] z-20 w-6 h-6 rounded-full
            bg-emerald-700 border border-emerald-600 shadow
            flex items-center justify-center text-white
            hover:bg-emerald-600 transition-colors"
        >
          <ChevronLeft className={`w-3.5 h-3.5 transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`} />
        </button>

        <SidebarContent
          collapsed={collapsed}
          user={user}
          onNavClick={undefined}
          onLogout={handleLogout}
        />
      </aside>

      {/* ── Mobile hamburger ── */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-3.5 left-4 z-50 w-9 h-9 rounded-xl
          bg-emerald-800 text-white flex items-center justify-center shadow-lg"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* ── Mobile drawer ── */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          {/* Drawer */}
          <aside
            style={sidebarStyle}
            className="relative w-60 flex flex-col h-full shadow-2xl"
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent
              collapsed={false}
              user={user}
              onNavClick={() => setMobileOpen(false)}
              onLogout={handleLogout}
            />
          </aside>
        </div>
      )}
    </>
  );
};

export default AdminSidebar;
