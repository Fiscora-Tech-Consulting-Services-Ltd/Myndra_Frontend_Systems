import "./Navbar.css";

export const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-logo">Myndra</h1>

        <input
          type="text"
          placeholder="Search for anything"
          className="navbar-search"
        />

        <div className="navbar-actions">
          <button className="navbar-login">Login</button>
          <button className="navbar-signup">Sign Up</button>
        </div>
      </div>
    </header>
  );
};