const Profile = ({ user }) => (
  <div>
    <h2 className="text-xl font-bold text-gray-800 mb-6">My Profile</h2>

    <div className="bg-white border border-gray-100 rounded-2xl p-6 max-w-md space-y-4 shadow-sm">
      {/* Avatar */}
      <div className="w-16 h-16 rounded-full bg-emerald-600 flex items-center justify-center text-white text-2xl font-bold">
        {user?.name?.[0]?.toUpperCase() ?? "U"}
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide">Full Name</p>
          <p className="font-semibold text-gray-800">{user?.name ?? "—"}</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide">Email</p>
          <p className="font-semibold text-gray-800">{user?.email ?? "—"}</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide">Role</p>
          <span className="inline-block text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full capitalize font-medium">
            {user?.role ?? "user"}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export default Profile;
