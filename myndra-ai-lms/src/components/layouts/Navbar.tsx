import "./Navbar.css";
import { ShoppingCartIcon, GlobeAltIcon } from "@heroicons/react/24/outline";

export const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Left section: Logo + Explore + Subscribe */}
        <div className="navbar-left">
          <h1 className="navbar-logo">Myndra</h1>
          <nav className="navbar-links">
            <a href="#">Explore</a>
            <a href="#">Subscribe</a>
          </nav>
        </div>

        {/* Center: Very long search bar */}
        <input
          type="text"
          placeholder="Search for anything"
          className="navbar-search"
        />

        {/* Right section: Business, Teach, cart, login, signup, language */}
        <div className="navbar-right">
          <a href="#">Myndra Business</a>
          <a href="#">Teach on Myndra</a>
          <ShoppingCartIcon className="navbar-icon" />
          <button className="navbar-login">Login</button>
          <button className="navbar-signup">Sign Up</button>
          <GlobeAltIcon className="navbar-icon" />
        </div>
      </div>
    </header>
  );
};