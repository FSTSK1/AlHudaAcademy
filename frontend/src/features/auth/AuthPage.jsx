import React, { useState } from "react";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";
import { FaQuran, FaBookOpen, FaStar, FaQuoteLeft, FaMosque } from "react-icons/fa";
import { GiBookCover, GiPrayerBeads } from "react-icons/gi";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");

  return (
    <div className="min-h-screen flex pt-20 pb-10 items-center justify-center bg-gradient-to-br from-emerald-50 via-green-50 to-emerald-100 px-4 relative overflow-hidden">
      
      {/* Islamic Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0 L30 60 M0 30 L60 30 M15 15 L45 45 M15 45 L45 15' stroke='%2310b981' stroke-width='1' fill='none'/%3E%3Ccircle cx='30' cy='30' r='8' stroke='%2310b981' stroke-width='1' fill='none'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '30px'
        }}></div>
      </div>

      {/* Decorative Islamic Elements */}
      <div className="absolute top-10 left-10 text-emerald-200 opacity-20">
        <FaMosque className="text-7xl" />
      </div>
      <div className="absolute bottom-10 right-10 text-emerald-200 opacity-20">
        <GiPrayerBeads className="text-7xl" />
      </div>

      <div className="w-full max-w-6xl flex flex-col lg:flex-row bg-white rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 relative z-10">
        
        {/* Left Side - Islamic Branding Section */}
        <div className="lg:w-1/2 bg-gradient-to-br from-emerald-700 to-emerald-900 p-8 lg:p-12 text-white relative overflow-hidden">
          {/* Islamic Pattern Overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0 L20 40 M0 20 L40 20 M10 10 L30 30 M10 30 L30 10' stroke='white' stroke-width='1' fill='none'/%3E%3Ccircle cx='20' cy='20' r='6' stroke='white' stroke-width='1' fill='none'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'repeat',
              backgroundSize: '20px'
            }}></div>
          </div>

          <div className="relative z-10 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-8">
                <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                  <FaQuran className="text-3xl" />
                </div>
                <div>
                  <span className="text-2xl font-bold tracking-tight">Alhuda Academy</span>
                  <p className="text-emerald-200 text-sm">Learn & Grow with Faith</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <h1 className="text-3xl lg:text-4xl font-bold leading-tight">
                  {isLogin ? "Welcome Back!" : "Begin Your Journey"}
                </h1>
                <p className="text-emerald-100 text-lg leading-relaxed">
                  {isLogin 
                    ? "Continue your path to knowledge and spiritual growth"
                    : "Join our Islamic learning community and enlighten your mind"
                  }
                </p>
              </div>
            </div>

            {/* Quran Verse */}
            <div className="hidden lg:block mt-12 bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-white/20">
              <FaQuoteLeft className="text-emerald-300 mb-3 text-2xl" />
              <p className="text-lg font-arabic leading-relaxed mb-2">
                "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ"
              </p>
              <p className="text-sm text-emerald-200">
                "Read! In the name of your Lord who created" - Surah Al-Alaq (96:1)
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-4 mt-8">
              <div className="flex items-center space-x-3 group">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <FaBookOpen className="text-sm" />
                </div>
                <span>Quran & Islamic Studies</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <GiBookCover className="text-sm" />
                </div>
                <span>Arabic Language Courses</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <FaStar className="text-sm" />
                </div>
                <span>Certified Scholars</span>
              </div>
            </div>

            {/* Testimonial */}
            <div className="hidden lg:block mt-8 p-4 bg-white/10 rounded-xl backdrop-blur-sm">
              <div className="flex items-center space-x-2 mb-2">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 text-xs" />
                ))}
              </div>
              <p className="text-sm italic">"Alhuda Academy transformed my understanding of Islam. Highly recommended!"</p>
              <p className="text-xs mt-2 text-emerald-200">- Ahmed Hassan, Student</p>
            </div>
          </div>
        </div>

        {/* Right Side - Form Section */}
        <div className="lg:w-1/2 p-8 lg:p-12 bg-white">
          
          {/* Tabs */}
          <div className="flex mb-8 bg-emerald-50 rounded-xl p-1">
            <button
              onClick={() => {
                setIsLogin(true);
                setError("");
              }}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-300 ${
                isLogin
                  ? "bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-md"
                  : "text-emerald-700 hover:text-emerald-800"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => {
                setIsLogin(false);
                setError("");
              }}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-300 ${
                !isLogin
                  ? "bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-md"
                  : "text-emerald-700 hover:text-emerald-800"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">
              {isLogin ? "Welcome Back 👋" : "Create Account"}
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              {isLogin 
                ? "Please enter your details to continue your journey"
                : "Join our community of knowledge seekers"
              }
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-3 bg-red-50 border-l-4 border-red-500 rounded-lg animate-shake">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {/* Conditional Form Rendering */}
          {isLogin ? (
            <LoginForm onError={setError} />
          ) : (
            <SignupForm onError={setError} />
          )}
          
          {/* Bottom Switch */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 text-sm">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError("");
                }}
                className="text-emerald-600 ml-2 font-semibold hover:text-emerald-700 transition-colors hover:underline"
              >
                {isLogin ? "Sign Up" : "Sign In"}
              </button>
            </p>
          </div>

          {/* Social Login */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-500">Or continue with</span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center space-x-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-200">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span className="text-sm text-gray-700">Google</span>
              </button>
              <button className="flex items-center justify-center space-x-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-200">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.03-2.682-.103-.253-.447-1.27.098-2.646 0 0 .84-.269 2.75 1.025.8-.223 1.65-.334 2.5-.334.85 0 1.7.111 2.5.334 1.91-1.294 2.75-1.025 2.75-1.025.545 1.376.201 2.393.099 2.646.64.698 1.03 1.591 1.03 2.682 0 3.841-2.337 4.687-4.565 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
                <span className="text-sm text-gray-700">GitHub</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default AuthPage;