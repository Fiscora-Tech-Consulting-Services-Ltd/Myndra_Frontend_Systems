// "use client";

// import "./globals.css";
// import { ReactNode, useState, useEffect } from "react";
// import { Navbar } from "@/components/layouts/Navbar";
// import StudentNavbar from "@/components/layouts/StudentNavbar";
// import { Footer } from "@/components/layouts/Footer";

// interface User {
//   first_name: string;
//   last_name: string;
//   role: string;
// }

// export default function RootLayout({ children }: { children: ReactNode }) {
//   const [user, setUser] = useState<User | null>(null);
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setMounted(true);

//     const token = localStorage.getItem("access_token");

//     if (token) {
//       try {
//         const decoded = JSON.parse(atob(token.split(".")[1]));

//         setUser({
//           first_name: decoded.first_name,
//           last_name: decoded.last_name,
//           role: decoded.role,
//         });
//       } catch (err) {
//         console.error("Invalid token");
//         setUser(null);
//       }
//     }
//   }, []);

//   const getInitials = () => {
//     if (!user) return "";
//     return user.first_name[0] + user.last_name[0];
//   };

//   // 🚨 Prevent flicker
//   if (!mounted) return null;

//   return (
//     <html lang="en">
//       <body className="root-body">
//         {user ? (
//           <StudentNavbar user={user} getInitials={getInitials} />
//         ) : (
//           <Navbar />
//         )}

//         <main className="content">{children}</main>
//         <Footer />
//       </body>
//     </html>
//   );
// }

import "./globals.css";
import { ReactNode } from "react";
import ClientLayout from "./ClientLayout";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}