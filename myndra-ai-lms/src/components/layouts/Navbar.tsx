"use client";

import "./Navbar.css";
import { ShoppingCartIcon, GlobeAltIcon } from "@heroicons/react/24/outline";
import ExploreDropdown from "../home/ExploreDropdown";
import Link from "next/link";


export const Navbar: React.FC = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Left: Logo + Explore + Subscribe */}
        <div className="navbar-left">
          <h1 className="navbar-logo">Myndra</h1>

          <nav className="navbar-links">
            {/* Explore dropdown */}
            <div className="dropdown">
              <a href="#" className="dropbtn">Find Courses</a>
              <div className="dropdown-menu">
                <ExploreDropdown />
              </div>
            </div>

            <a href="#">Subscribe</a>
          </nav>
        </div>

        {/* Center: Search */}
        <input
          type="text"
          placeholder="Search for anything"
          className="navbar-search"
        />

        {/* Right section */}
        <div className="navbar-right">
          <a href="#">Myndra Business</a>
          <a href="/teach">Teach on Myndra</a>
          <ShoppingCartIcon className="navbar-icon" />
          <Link href="/login">
          <button className="navbar-login">Login</button>
          </Link>
           <Link href="/signup">
              <button className="navbar-signup">Sign Up</button>
          </Link>
          <GlobeAltIcon className="navbar-icon" />
        </div>

      </div>
    </header>
  );
};