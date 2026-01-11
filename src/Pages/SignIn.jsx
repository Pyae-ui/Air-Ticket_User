import { useState } from "react";

export default function SignIn() {
  const [open, setOpen] = useState(false);
  const [screen, setScreen] = useState("login"); // login | register | forgot

  return (
    <>
      {/* OPEN MODAL BUTTON */}
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 bg-black text-white rounded-md"
      >
        Sign In / Register
      </button>

      {/* MODAL OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
          onClick={() => setOpen(false)}
        >
          {/* MODAL BOX */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md rounded-lg shadow-lg p-6"
          >
            {/* LOGIN + REGISTER TABS (Only for login & register screens) */}
            {(screen === "login" || screen === "register") && (
              <>
                <div className="flex border-b mb-6">
                  <button
                    onClick={() => setScreen("login")}
                    className={`flex-1 py-2 text-center text-sm ${
                      screen === "login"
                        ? "border-b-2 border-black font-semibold"
                        : "text-gray-500"
                    }`}
                  >
                    Log In
                  </button>
                  <button
                    onClick={() => setScreen("register")}
                    className={`flex-1 py-2 text-center text-sm ${
                      screen === "register"
                        ? "border-b-2 border-black font-semibold"
                        : "text-gray-500"
                    }`}
                  >
                    Register
                  </button>
                </div>
              </>
            )}

            {/* ------------ LOGIN SCREEN ------------ */}
            {screen === "login" && (
              <>
                <div className="mb-4">
                  <label className="text-sm text-gray-700">Email/Username</label>
                  <input
                    type="text"
                    className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                <div className="mb-4">
                  <label className="text-sm text-gray-700">Password</label>
                  <input
                    type="password"
                    className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                <button className="w-full bg-black text-white py-2 rounded-md">
                  Sign In
                </button>

                <p
                  className="text-xs text-center text-gray-600 mt-3 cursor-pointer hover:underline"
                  onClick={() => setScreen("forgot")}
                >
                  Forgot Password?
                </p>

                <p className="text-xs text-center mt-2">
                  Don't have an account?{" "}
                  <span
                    className="text-blue-600 cursor-pointer hover:underline"
                    onClick={() => setScreen("register")}
                  >
                    Register
                  </span>
                </p>
              </>
            )}

            {/* ------------ REGISTER SCREEN ------------ */}
            {screen === "register" && (
              <>
                <h2 className="text-lg font-semibold mb-4">Join us</h2>
                 <p className="text-xs text-gray-600 mb-4">
                    Please fill in your details to get started.
                </p>
                <div className="mb-4">
                  <label className="text-sm text-gray-700">Username</label>
                  <input
                    type="text"
                    className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                <div className="mb-4">
                  <label className="text-sm text-gray-700">Email Address</label>
                  <input
                    type="email"
                    className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                <div className="mb-4">
                  <label className="text-sm text-gray-700">Password</label>
                  <input
                    type="password"
                    className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                <button className="w-full bg-black text-white py-2 rounded-md">
                  Sign Up
                </button>

                <p className="text-xs text-center mt-3">
                  Already have an account?{" "}
                  <span
                    className="text-blue-600 cursor-pointer hover:underline"
                    onClick={() => setScreen("login")}
                  >
                    Log In
                  </span>
                </p>
              </>
            )}

            {/* ------------ FORGOT PASSWORD SCREEN ------------ */}
            {screen === "forgot" && (
              <>
                <h2 className="text-lg font-semibold mb-1">Forgot Password?</h2>
                <p className="text-xs text-gray-600 mb-4">
                  Enter your email and we’ll send you a reset link.
                </p>

                <label className="text-sm text-gray-700">Email Address</label>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-black mb-4"
                />

                <button className="w-full bg-black text-white py-2 rounded-md">
                  Send Reset Link
                </button>

                <p
                  className="text-xs text-center text-blue-600 hover:underline cursor-pointer mt-3"
                  onClick={() => setScreen("login")}
                >
                  Back to Login
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
