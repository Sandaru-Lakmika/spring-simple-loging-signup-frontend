import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-6xl mx-auto px-4 pt-16 pb-10 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left side */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Simple Login & Signup System
          </h1>
          <p className="mt-4 text-gray-600 text-lg">
            A small Spring Boot + MySQL backend with a clean React frontend.
            Signup users, then login securely.
          </p>

          <div className="mt-6 flex gap-3">
            <Link
              to="/signup"
              className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="px-6 py-3 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-100"
            >
              I already have an account
            </Link>
          </div>

          {/* Feature cards */}
          <div className="mt-10 grid sm:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border">
              <h3 className="font-bold text-gray-900">Fast</h3>
              <p className="text-sm text-gray-600 mt-1">
                Vite + Tailwind gives super fast UI.
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border">
              <h3 className="font-bold text-gray-900">Connected</h3>
              <p className="text-sm text-gray-600 mt-1">
                React talks directly to your Spring API.
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border">
              <h3 className="font-bold text-gray-900">Beginner Friendly</h3>
              <p className="text-sm text-gray-600 mt-1">
                Clean structure, easy to extend later.
              </p>
            </div>
          </div>
        </div>

        {/* Right side hero mock */}
        <div className="bg-white rounded-2xl shadow-lg border p-8">
          <div className="h-56 bg-gradient-to-tr from-blue-100 to-blue-50 rounded-xl flex items-center justify-center">
            <p className="text-blue-600 font-bold text-xl">
              Welcome 👋
            </p>
          </div>
          <p className="mt-4 text-gray-600 text-center">
            Start by creating an account, then login.
          </p>
        </div>
      </div>
    </div>
  );
}
