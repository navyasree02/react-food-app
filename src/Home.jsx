import React from "react";
import "./Home.css";

function Home() {
  const categories = [
    { name: "Pizza", emoji: "🍕" },
    { name: "Burgers", emoji: "🍔" },
    { name: "Biryani", emoji: "🍛" },
    { name: "Chinese", emoji: "🍜" },
    { name: "Desserts", emoji: "🍰" },
    { name: "Drinks", emoji: "🥤" },
  ];

  const foods = [
    {
      name: "Cheese Pizza",
      category: "Italian • Fast Food",
      price: "₹249",
      rating: "4.8",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    },
    {
      name: "Classic Burger",
      category: "American • Burger",
      price: "₹179",
      rating: "4.7",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    },
    {
      name: "Chicken Biryani",
      category: "Indian • Biryani",
      price: "₹299",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600",
    },
    {
      name: "Chocolate Cake",
      category: "Dessert • Sweet",
      price: "₹149",
      rating: "4.6",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
    },
  ];

  return (
    <div className="food-app">

      {/* Navbar */}
      <nav className="navbar">
        <div className="brand">
          <span>Food</span>ie.
        </div>

        <ul className="nav-menu">
          <li><a href="#">Home</a></li>
          <li><a href="#categories">Categories</a></li>
          <li><a href="#popular">Popular Foods</a></li>
          <li><a href="#about">About</a></li>
        </ul>

        <div className="nav-actions">
          <button className="login-btn">Login</button>
          <button className="cart-btn">🛒 Cart</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">🍴 Delicious Food, Delivered Fast</span>

          <h1>
            Order Your
            <br />
            Favourite <span>Food</span>
            <br />
            Anytime!
          </h1>

          <p>
            Discover the best food from your favourite restaurants.
            Fresh, delicious meals delivered right to your doorstep.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Order Now →</button>
            <button className="secondary-btn">Explore Menu</button>
          </div>

          <div className="hero-stats">
            <div>
              <h2>10K+</h2>
              <p>Happy Customers</p>
            </div>
            <div>
              <h2>500+</h2>
              <p>Restaurants</p>
            </div>
            <div>
              <h2>4.9★</h2>
              <p>Customer Rating</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
            alt="Delicious healthy food"
          />
          <div className="delivery-card">
            <span>🚀</span>
            <div>
              <h4>Fast Delivery</h4>
              <p>Within 30 minutes</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories section" id="categories">
        <div className="section-heading">
          <div>
            <span className="sub-heading">OUR MENU</span>
            <h2>Explore Categories</h2>
          </div>
          <a href="#popular">View All →</a>
        </div>

        <div className="category-grid">
          {categories.map((item) => (
            <div className="category-card" key={item.name}>
              <div className="category-icon">{item.emoji}</div>
              <h3>{item.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Foods */}
      <section className="popular section" id="popular">
        <div className="section-heading">
          <div>
            <span className="sub-heading">CUSTOMER FAVOURITES</span>
            <h2>Popular Dishes</h2>
          </div>
          <a href="#popular">View All →</a>
        </div>

        <div className="food-grid">
          {foods.map((food) => (
            <div className="food-card" key={food.name}>
              <div className="food-image">
                <img src={food.image} alt={food.name} />
                <span className="food-rating">⭐ {food.rating}</span>
              </div>

              <div className="food-info">
                <h3>{food.name}</h3>
                <p>{food.category}</p>

                <div className="food-bottom">
                  <h3>{food.price}</h3>
                  <button aria-label={`Add ${food.name} to cart`}>+</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Special Offer */}
      <section className="offer-section" id="about">
        <div className="offer-content">
          <span>LIMITED TIME OFFER</span>
          <h2>Get 30% OFF on Your First Order!</h2>
          <p>Enjoy delicious meals with amazing discounts.</p>
          <button className="primary-btn">Order Today →</button>
        </div>
        <div className="offer-emoji">🍔</div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h2><span>Food</span>ie.</h2>
        <p>Good food, good mood. Delivered with love ❤️</p>

        <div className="footer-links">
          <a href="#">Home</a>
          <a href="#categories">Categories</a>
          <a href="#popular">Menu</a>
          <a href="#about">About Us</a>
        </div>

        <hr />
        <p>© 2026 Foodie. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;