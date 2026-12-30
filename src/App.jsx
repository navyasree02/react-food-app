
import React from "react";

import {
  BrowserRouter,
  NavLink,
  Route,
  Routes,
  Navigate
} from "react-router-dom";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import AboutUs from "./AboutUs";
import Cart from "./Cart";
import Desserts from "./Desserts";
import Drinks from "./Drinks";
import Register from "./Register";
import Login from "./Login";

import { useSelector } from "react-redux";

import "./App.css";

function App() {

  // Redux Cart
  const cartItems = useSelector(
    (globalState) => globalState.cart || []
  );

  // Logged-in User
  const user = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );

  // Logout Function
  const logoutLogics = () => {
    localStorage.removeItem("loggedInUser");
    window.location.reload();
  };

  return (
    <BrowserRouter>

      <div className="app-container">

        {/* Navigation Bar */}

        <nav className="navbar">

          {/* Company Logo */}

          <div className="company-logo">

            <NavLink to="/home" className="logo-link">
              Terra<span>Bloom.</span>
            </NavLink>

            <p>FRESHNESS AT YOUR DOORSTEP</p>

          </div>

          {/* Navigation Menu */}

          <div className="nav-menu">

            <NavLink to="/home" className="nav-link">
              <span className="nav-icon">🏠</span>
              <span>Home</span>
            </NavLink>

            <NavLink to="/veg" className="nav-link">
              <span className="nav-icon">🥗</span>
              <span>Veg</span>
            </NavLink>

            <NavLink to="/nonveg" className="nav-link">
              <span className="nav-icon">🍗</span>
              <span>Non-Veg</span>
            </NavLink>

            <NavLink to="/dessert" className="nav-link">
              <span className="nav-icon">🍰</span>
              <span>Dessert</span>
            </NavLink>

            <NavLink to="/drinks" className="nav-link">
              <span className="nav-icon">🥤</span>
              <span>Drinks</span>
            </NavLink>

            <NavLink to="/aboutus" className="nav-link">
              <span className="nav-icon">ℹ️</span>
              <span>About Us</span>
            </NavLink>
            <NavLink
  to="/register"
  className="nav-link register-link"
>
  <span className="nav-icon">📝</span>
  <span>Register</span>
</NavLink>

            <NavLink to="/cart" className="nav-link">
              <span className="cart-icon-wrapper">
              <span className="nav-icon">🛒</span>
              <span className="cart-count">
                {cartItems.length}
                 </span>
                 </span>
                  <span>Cart</span>
            </NavLink>

            {/* Login / Logout */}

            {user ? (

              <div className="user-section">

                <span className="welcome-user">
                  Welcome, {
                    user.email.substring(
                      0,
                      user.email.indexOf("@")
                    )
                  }
                </span>

                <button
                  className="logout-btn"
                  onClick={logoutLogics}
                >
                  Logout
                </button>

              </div>

            ) : (

              <NavLink
                to="/login"
                className="nav-link login-link"
              >
                <span className="nav-icon">🔐</span>
                <span>Login</span>
              </NavLink>

            )}

          </div>

        </nav>

        {/* Page Content */}

        <main className="main-content">

          <Routes>

            <Route
              path="/"
              element={<Navigate to="/home" replace />}
            />

            <Route
              path="/home"
              element={<Home />}
            />

            <Route
              path="/veg"
              element={<Veg />}
            />

            <Route
              path="/nonveg"
              element={<NonVeg />}
            />

            {/* Desserts Page */}

            <Route
              path="/dessert"
              element={<Desserts />}
            />

            {/* Drinks Page */}

            <Route
              path="/drinks"
              element={<Drinks />}
            />

            <Route
              path="/aboutus"
              element={<AboutUs />}
            />

            <Route
              path="/cart"
              element={<Cart />}
            />

            <Route
              path="/register"
              element={<Register />}
            />

            <Route
              path="/login"
              element={<Login />}
            />

          </Routes>

        </main>

      </div>

    </BrowserRouter>
  );
}

export default App;
