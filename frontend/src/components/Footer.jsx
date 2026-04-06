import { Link } from "react-router-dom";
import {
  FaGraduationCap, FaEnvelope, FaPhone, FaMapMarkerAlt,
  FaFacebook, FaTwitter, FaInstagram, FaYoutube,
} from "react-icons/fa";

const QUICK_LINKS = ["About Us", "Courses", "Instructors", "Testimonials", "Blog"];
const SUPPORT_LINKS = ["FAQ", "Help Center", "Terms of Service", "Privacy Policy", "Contact Us"];

const SOCIAL = [
  { icon: FaFacebook,  href: "#" },
  { icon: FaTwitter,   href: "#" },
  { icon: FaInstagram, href: "#" },
  { icon: FaYoutube,   href: "#" },
];

const Footer = () => (
  <footer className="bg-gray-900 text-white pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-emerald-600 p-2 rounded-lg">
              <FaGraduationCap className="text-2xl" />
            </div>
            <span className="text-xl font-bold">
              AlHuda<span className="text-emerald-500">Academy</span>
            </span>
          </div>
          <p className="text-gray-400 mb-4">
            Empowering minds with Islamic knowledge and modern skills for a better future.
          </p>
          <div className="flex gap-3">
            {SOCIAL.map(({ icon: Icon, href }) => (
              <a key={href + Icon.name} href={href}
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {QUICK_LINKS.map((item) => (
              <li key={item}>
                <a href="#" className="text-gray-400 hover:text-emerald-500 transition-colors">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-lg font-bold mb-4">Support</h4>
          <ul className="space-y-2">
            {SUPPORT_LINKS.map((item) => (
              <li key={item}>
                <a href="#" className="text-gray-400 hover:text-emerald-500 transition-colors">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-bold mb-4">Contact Us</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-gray-400">
              <FaMapMarkerAlt className="mt-1 text-emerald-500 flex-shrink-0" />
              <span>123 Islamic Center, Knowledge City, Dubai</span>
            </li>
            <li className="flex items-center gap-3 text-gray-400">
              <FaPhone className="text-emerald-500" />
              <span>+971 50 123 4567</span>
            </li>
            <li className="flex items-center gap-3 text-gray-400">
              <FaEnvelope className="text-emerald-500" />
              <span>info@alhudaacademy.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-gray-800 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} AlHuda Academy. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
