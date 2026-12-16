import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-tag">ABOUT FOODIE</span>
          <h1>
            Good Food.
            <br />
            Good Mood.
            <br />
            <span>Great Moments.</span>
          </h1>
          <p>
            We believe great food brings people together.
            Our mission is to make delicious food accessible
            to everyone, anytime and anywhere.
          </p>
          <button>Explore Our Story →</button>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
            alt="Delicious food"
          />
        </div>
      </section>

      {/* About Content */}
      <section className="about-intro">
        <div className="about-intro-image">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800"
            alt="Restaurant dining"
          />
        </div>

        <div className="about-intro-content">
          <span className="about-subtitle">WHO WE ARE</span>
          <h2>Making Every Meal Special</h2>
          <p>
            Welcome to Foodie! We are passionate about connecting
            food lovers with their favourite meals. From local
            restaurants to delicious cuisines, we bring everything
            you love directly to your doorstep.
          </p>
          <p>
            Our platform is designed to make food ordering simple,
            convenient and enjoyable. Whether you are craving a
            pizza, burger, biryani or dessert, we have something
            special for you.
          </p>

          <div className="about-features">
            <div>✓ Fresh & Quality Food</div>
            <div>✓ Fast Delivery</div>
            <div>✓ Easy Online Ordering</div>
            <div>✓ Customer Satisfaction</div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="mission-section">
        <div className="mission-card">
          <div className="mission-icon">🎯</div>
          <h2>Our Mission</h2>
          <p>
            To deliver happiness through delicious food,
            excellent service and a seamless food ordering
            experience for everyone.
          </p>
        </div>

        <div className="mission-card">
          <div className="mission-icon">🚀</div>
          <h2>Our Vision</h2>
          <p>
            To become a trusted food delivery platform that
            connects people, restaurants and communities
            through the love of food.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">
        <div className="about-heading">
          <span className="about-subtitle">WHY FOODIE?</span>
          <h2>Why Choose Us</h2>
          <p>
            We make your food ordering experience better
            with every order.
          </p>
        </div>

        <div className="why-grid">
          <div className="why-card">
            <span>🍔</span>
            <h3>Quality Food</h3>
            <p>Enjoy delicious meals prepared with care and quality ingredients.</p>
          </div>

          <div className="why-card">
            <span>🚚</span>
            <h3>Fast Delivery</h3>
            <p>Get your favourite meals delivered quickly to your doorstep.</p>
          </div>

          <div className="why-card">
            <span>💳</span>
            <h3>Easy Payments</h3>
            <p>Enjoy a simple and convenient checkout experience.</p>
          </div>

          <div className="why-card">
            <span>❤️</span>
            <h3>Customer First</h3>
            <p>Your satisfaction and happiness are always our priority.</p>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="about-stats">
        <div>
          <h2>10K+</h2>
          <p>Happy Customers</p>
        </div>
        <div>
          <h2>500+</h2>
          <p>Restaurants</p>
        </div>
        <div>
          <h2>50K+</h2>
          <p>Orders Delivered</p>
        </div>
        <div>
          <h2>4.9★</h2>
          <p>Customer Rating</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="about-footer">
        <h2><span>Food</span>ie.</h2>
        <p>Good food, good mood. Delivered with love ❤️</p>
        <div className="about-footer-links">
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact</a>
        </div>
        <hr />
        <p>© 2026 Foodie. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default AboutUs;