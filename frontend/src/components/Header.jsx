import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaGraduationCap } from "react-icons/fa";
import { useUser } from "../context/UserContext";

const NAV_LINKS = [
  { name: "Home",    href: "/" },
  { name: "Courses", href: "/courses" },
  { name: "About",   href: "/about" },
  { name: "Contact", href: "/contact" },
];

const Header = () => {
  const [scrolled,        setScrolled]        = useState(false);
  const [mobileMenuOpen,  setMobileMenuOpen]  = useState(false);
  const { user, isAuth } = useUser();
  const navigate = useNavigate();

  // Change navbar background on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Navigate to dashboard if logged in, otherwise to auth page
  const handleAccountClick = () => {
    if (isAuth && user) {
      navigate(user.role === "admin" ? "/admin/dashboard" : "/dashboard");
    } else {
      navigate("/auth");
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? "bg-white shadow-lg py-2" : "bg-transparent py-4"
    }`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-emerald-600 text-white p-2 rounded-lg">
              <FaGraduationCap className="text-2xl" />
            </div>
            <span className={`text-xl font-bold ${scrolled ? "text-gray-900" : "text-white"}`}>
              AlHuda<span className="text-emerald-500">Academy</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(({ name, href }) => (
              <Link
                key={name}
                to={href}
                className={`font-medium transition-colors ${
                  scrolled ? "text-gray-700 hover:text-emerald-500" : "text-white hover:text-emerald-200"
                }`}
              >
                {name}
              </Link>
            ))}
          </div>

          {/* Account button */}
          <div className="hidden md:flex">
            <button
              onClick={handleAccountClick}
              className="bg-emerald-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-emerald-700 transition"
            >
              {isAuth ? `Hi, ${user?.name}` : "My Account"}
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden text-2xl ${scrolled ? "text-gray-900" : "text-white"}`}
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 bg-white p-4 rounded-lg shadow">
            {NAV_LINKS.map(({ name, href }) => (
              <Link
                key={name}
                to={href}
                className="block py-2 text-gray-700 hover:text-emerald-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                {name}
              </Link>
            ))}
            <div className="mt-4 border-t pt-4">
              <button
                onClick={() => { handleAccountClick(); setMobileMenuOpen(false); }}
                className="w-full bg-emerald-600 text-white py-2 rounded-lg font-semibold"
              >
                {isAuth ? `Hi, ${user?.name}` : "My Account"}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Header;
