import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);

  // GET USER SESSION
  useEffect(() => {
    getUser();

    supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);

      if (session?.user) {
        createProfileIfNotExists(session.user);
        fetchProfile(session.user.id);
      }
    });
  }, []);

  const getUser = async () => {
    const { data } = await supabase.auth.getUser();

    if (data?.user) {
      setUser(data.user);
      createProfileIfNotExists(data.user);
      fetchProfile(data.user.id);
    }
  };

  // 🔥 CREATE PROFILE AUTOMATICALLY AFTER LOGIN
  const createProfileIfNotExists = async (user) => {
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (!data) {
      await supabase.from("profiles").insert({
        id: user.id,
        full_name: user.user_metadata?.full_name || "User",
      });
    }
  };

  // GET PROFILE
  const fetchProfile = async (userId) => {
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    setProfile(data);
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  };

  return (
    <AuthContext.Provider value={{ user, profile, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);