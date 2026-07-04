import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useTheme } from "../context/ThemeContext";

const NavBar = () => {
  const [profile, setProfile] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();

    // 🔥 Listen for login/logout changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      fetchProfile();
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const fetchProfile = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setIsLoggedIn(false);
      setProfile(null);
      return;
    }

    setIsLoggedIn(true);

    const { data, error } = await supabase
      .from("profiles")
      .select("full_name")
      .eq("id", user.id)
      .single();

    if (error) {
      console.log(error);
      return;
    }

    setProfile(data);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsLoggedIn(false);
    setProfile(null);
    navigate("/login");
  };

  const handleCurrencyManagerClick = () => {
  window.location.reload();
};

return (
  <nav className="bg-black shadow-md fixed top-0 left-0 w-full z-50">

    <div className="max-w-7xl mx-auto px-4 py-2 md:py-0">

      {/* Main Row */}
      <div className="flex flex-col md:flex-row md:items-center md:h-16 gap-3 md:gap-0">

        {/* Logo + Title */}
        <div className="flex items-center gap-2">

          <img
            src="/dollar.png"
            alt="Logo"
            className="h-8 md:h-10 w-auto"
          />

          <h1
            onClick={() => window.location.reload()}
            className="text-lg sm:text-xl md:text-2xl font-bold text-zinc-50 hover:text-[#2563EB] cursor-pointer"
          >
            Currency Manager
          </h1>

        </div>

        {/* Menu */}
        <ul className="flex flex-col md:flex-row gap-2 md:gap-6 lg:gap-8 text-sm sm:text-base md:text-lg lg:text-[20px] ml-0 md:ml-auto items-start md:items-center w-full md:w-auto">

          {isLoggedIn ? (
            <>
              <li>
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) =>
                    isActive
                      ? "text-[#2563EB] underline decoration-[#2563EB] decoration-2 md:decoration-4 underline-offset-4 md:underline-offset-8"
                      : "text-zinc-50 hover:text-[#2563EB]"
                  }
                >
                  Dashboard
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/currencies"
                  className={({ isActive }) =>
                    isActive
                      ? "text-[#2563EB] underline decoration-[#2563EB] decoration-2 md:decoration-4 underline-offset-4 md:underline-offset-8"
                      : "text-zinc-50 hover:text-[#2563EB]"
                  }
                >
                  Currencies
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/add-currency"
                  className={({ isActive }) =>
                    isActive
                      ? "text-[#2563EB] underline decoration-[#2563EB] decoration-2 md:decoration-4 underline-offset-4 md:underline-offset-8"
                      : "text-zinc-50 hover:text-[#2563EB]"
                  }
                >
                  Add Currency
                </NavLink>
              </li>

              {/* User */}
              <li className="text-[#2563EB] font-semibold text-sm sm:text-base">
                Welcome, {profile?.full_name || "User"}
              </li>

              {/* Logout */}
              <li>
                <button
                  onClick={handleLogout}
                  className="text-red-500 hover:text-red-400 text-sm sm:text-base"
                >
                  Logout
                </button>
              </li>

              {/* <button
  onClick={toggleTheme}
  className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors duration-300 ${
    theme === "dark" ? "bg-[#2563EB]" : "bg-gray-400"
  }`}
>
  <span
    className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform duration-300 ${
      theme === "dark" ? "translate-x-8" : "translate-x-1"
    }`}
  />

  <span className="absolute left-2 text-xs">
    ☀️
  </span>

  <span className="absolute right-2 text-xs">
    🌙
  </span>
</button> */}
            </>
          ) : (
            <>
              <li>
                <NavLink
                  to="/login"
                  className="text-zinc-50 hover:text-[#2563EB]"
                >
                  Login
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/signup"
                  className="text-zinc-50 hover:text-[#2563EB]"
                >
                  Sign Up
                </NavLink>
              </li>
            </>
          )}

        </ul>

      </div>

    </div>
  </nav>
);
}

export default NavBar;