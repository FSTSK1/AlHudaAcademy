import { Outlet } from "react-router-dom";
import AdminSidebar from "../features/admin/AdminSidebar";
import AdminNavbar from "../features/admin/AdminNavbar";

const AdminLayout = () => (
  <div className="flex h-screen bg-gray-50 overflow-hidden">
    <AdminSidebar />
    <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
      <AdminNavbar />
      <main className="flex-1 overflow-y-auto p-4 sm:p-6">
        <Outlet />
      </main>
    </div>
  </div>
);

export default AdminLayout;
