"use client";

import "./StudentNavbar.css";
import {
  ShoppingCartIcon,
  BellIcon,
  HeartIcon,
} from "@heroicons/react/24/outline";
import ExploreDropdown from "../home/ExploreDropdown";
import Link from "next/link";

interface User {
  first_name: string;
  last_name: string;
  role: string;
}

interface Props {
  user: User;
  getInitials: () => string;
}

export default function StudentNavbar({ user, getInitials }: Props) {
  return (
    <>
      {/* 🔝 NAVBAR */}
      <header className="navbar">
        <div className="navbar-container">

          {/* LEFT */}
          <div className="navbar-left">
            <Link href="/">
              <h1 className="navbar-logo">Myndra</h1>
            </Link>

            <nav className="navbar-links">
              <div className="dropdown">
                <span className="dropbtn">Explore</span>
                <div className="dropdown-menu">
                  <ExploreDropdown />
                </div>
              </div>
            </nav>
          </div>

          {/* CENTER SEARCH */}
          <input
            type="text"
            placeholder="Search for anything"
            className="navbar-search"
          />

          {/* RIGHT */}
          <div className="navbar-right">
            <span>Myndra Business</span>
            <span>Teach on Myndra</span>
            <span>My learning</span>

            <HeartIcon className="navbar-icon" />
            <ShoppingCartIcon className="navbar-icon" />
            <BellIcon className="navbar-icon" />

            {/* Avatar */}
            <div className="navbar-avatar" title={`${user.first_name} ${user.last_name}`}>
              {getInitials()}
            </div>
          </div>
        </div>
      </header>

      {/* 🔻 CATEGORY BAR (like Udemy) */}
      <section className="categories">
        {[
          "Development",
          "Business",
          "Finance & Accounting",
          "IT & Software",
          "Office Productivity",
          "Personal Development",
          "Design",
          "Marketing",
          "Health & Fitness",
          "Music",
        ].map((cat) => (
          <span key={cat}>{cat}</span>
        ))}
      </section>
    </>
  );
}