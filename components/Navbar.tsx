import React from "react";
import Button from "./ui/button";
import { useOutletContext } from "react-router-dom";
const Navbar = () => {
  const { isSignedIn, userName, signIn, signOut } =
    useOutletContext<AuthContext>();

  const handleAuthClick = async () => {
    if (isSignedIn) {
      try {
        await signOut();
      } catch (e) {
        console.error("Error signing out:", e);
      }
      return;
    }

    try {
      await signIn();
    } catch (e) {
      console.error("Error signing in:", e);
    }
  };
  return (
    <header className="navbar">
      <nav className="inner">
        <div className="left">
          <div className="brand">Roomify</div>
          <ul className="links">
            <a href="#">Products</a>
            <a href="#">Pricing</a>
            <a href="#">community</a>
            <a href="#">Enterprise</a>
          </ul>
        </div>

        <div className="actions">
          {isSignedIn ? (
            <>
              <span className="gretting">
                {userName ? `Welcome, ${userName}!` : "Signed in"}
              </span>
              <Button size="sm" onClick={handleAuthClick} className="btn">
                Log out
              </Button>
            </>
          ) : (
            <div>
              <Button
                onClick={handleAuthClick}
                size="sm"
                className="login"
                variant="ghost"
              >
                Log In
              </Button>
              <a href="#upload" className="cta">
                Get Started
              </a>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
