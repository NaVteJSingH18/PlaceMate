import { FaBell, FaSearch, FaChevronDown, FaHome, FaBuilding, FaUsers, FaFileAlt } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import { usePlacement } from "../../context/placementStore";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Logo from "../common/Logo";

const navLinks = [
  { name: "Dashboard", path: "/dashboard", icon: <FaHome /> },
  { name: "Companies", path: "/companies", icon: <FaBuilding /> },
  { name: "Students", path: "/students", icon: <FaUsers />, adminOnly: true },
  { name: "Applications", path: "/applications", icon: <FaFileAlt /> },
];

function Navbar() {
  const { user, logout } = useAuth();
  const { companies, applications } = usePlacement();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const displayedLinks = navLinks.filter((link) => {
    if (link.adminOnly && user?.role !== "admin") return false;
    return true;
  });

  const notifications = user?.role === "admin"
    ? applications.slice(0, 5).map((app, index) => ({
        id: app._id || index,
        text: `New application received from ${app.student?.name || "a student"} for ${app.job?.title || "a role"}.`,
        time: app.createdAt ? new Date(app.createdAt).toLocaleString() : "Recently applied",
        isUnread: true,
      }))
    : companies.slice(0, 5).map((job, index) => ({
        id: job._id || index,
        text: `New Opportunity: ${job.company?.name || "Company"} - ${job.title}.`,
        time: job.createdAt ? new Date(job.createdAt).toLocaleString() : "Recently added",
        isUnread: true,
      }));

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between bg-white/80 backdrop-blur-lg px-4 py-4 sm:px-6 lg:px-8 border-b border-slate-200">
      
      {/* Left: Logo */}
      <div className="flex items-center gap-8 lg:w-1/4">
        <Logo />
      </div>

      {/* Center: Navigation Links */}
      <nav className="hidden lg:flex items-center gap-1 justify-center flex-1">
        {displayedLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                isActive
                  ? "bg-teal-50 text-teal-700 shadow-sm"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`
            }
          >
            <span className="text-lg">{link.icon}</span>
            {link.name}
          </NavLink>
        ))}
      </nav>

      {/* Right: Search, Notifications, Profile */}
      <div className="flex flex-1 items-center justify-end gap-3 sm:gap-5 lg:w-1/4">
        
        <div className="hidden xl:block relative w-48 2xl:w-64">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
          <input 
            type="text" 
            placeholder="Search" 
            className="h-10 w-full rounded-full bg-slate-100/50 pl-10 pr-4 text-sm font-medium text-slate-700 outline-none transition focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-300 border border-transparent"
          />
        </div>

        <div className="relative">
          <button
            aria-label="Notifications"
            onClick={() => {
              setIsNotificationsOpen(!isNotificationsOpen);
              setIsDropdownOpen(false);
            }}
            className="relative grid h-10 w-10 place-items-center rounded-full bg-slate-100/50 text-slate-500 transition hover:bg-slate-200 hover:text-slate-700"
            type="button"
          >
            <FaBell />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
          </button>
          
          {isNotificationsOpen && (
            <div className="absolute right-0 mt-2 w-[400px] max-w-[90vw] bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <h3 className="font-semibold text-slate-800 text-sm">Notifications <span className="text-teal-600 font-medium">({notifications.length})</span></h3>
              </div>
              <div className="max-h-[350px] overflow-y-auto custom-scrollbar">
                {notifications.length > 0 ? notifications.map((notif) => (
                  <div key={notif.id} className="p-4 border-b border-slate-50 hover:bg-slate-50 transition flex gap-3">
                    <div className="pt-1">
                      <div className={`h-2 w-2 rounded-full ${notif.isUnread ? 'bg-teal-600' : 'bg-slate-200'}`}></div>
                    </div>
                    <div>
                      <p className="text-sm text-slate-700 leading-snug">{notif.text}</p>
                      <p className="text-[11px] text-slate-400 mt-1.5 font-medium">{notif.time}</p>
                    </div>
                  </div>
                )) : (
                  <div className="p-6 text-sm text-slate-500 text-center">No new notifications</div>
                )}
              </div>
              <div className="p-3 text-center border-t border-slate-100 bg-slate-50">
                <button className="text-sm font-bold text-teal-600 hover:text-teal-700">View all notifications</button>
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            onClick={() => {
              setIsDropdownOpen(!isDropdownOpen);
              setIsNotificationsOpen(false);
            }}
            className="flex items-center gap-2 rounded-full bg-slate-100/50 pl-2 pr-3 py-1.5 transition hover:bg-slate-200"
          >
            <div className="grid h-7 w-7 place-items-center rounded-full bg-teal-600 text-white font-bold text-xs">
              {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-sm font-bold text-slate-900 leading-tight">{user?.name || "User Name"}</p>
            </div>
            <FaChevronDown className="ml-0.5 text-[10px] text-slate-400" />
          </button>
          
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg py-2 z-50">
              <Link
                to="/profile"
                className="block px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-teal-600"
                onClick={() => setIsDropdownOpen(false)}
              >
                My Profile
              </Link>
              <button
                onClick={handleLogout}
                className="block w-full text-left px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
