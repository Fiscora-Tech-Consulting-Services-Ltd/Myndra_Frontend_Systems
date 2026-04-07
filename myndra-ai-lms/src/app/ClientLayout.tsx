"use client";

import { useState, useEffect, ReactNode } from "react";
import { Navbar } from "@/components/layouts/Navbar";
import StudentNavbar from "@/components/layouts/StudentNavbar";
import { Footer } from "@/components/layouts/Footer";

interface User {
  first_name: string;
  last_name: string;
  role: string;
}

export default function ClientLayout({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const token = localStorage.getItem("access_token");

    if (token) {
      try {
        const decoded = JSON.parse(atob(token.split(".")[1]));

        setUser({
          first_name: decoded.first_name,
          last_name: decoded.last_name,
          role: decoded.role,
        });
      } catch {
        setUser(null);
      }
    }
  }, []);

  const getInitials = () => {
    if (!user) return "";
    return user.first_name[0] + user.last_name[0];
  };

  if (!mounted) return null;

  return (
    <>
      {user ? (
        <StudentNavbar user={user} getInitials={getInitials} />
      ) : (
        <Navbar />
      )}

      <main className="content">{children}</main>
      <Footer />
    </>
  );
}