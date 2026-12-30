
import React from "react";
import "./Drinks.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Drinks() {
  const dispatch = useDispatch();

  const drinksData = [
    {
      id: 1,
      name: "Classic Mojito",
      price: 120,
      category: "Refreshing Drinks",
      image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500"
    },
    {
      id: 2,
      name: "Blue Lagoon Mojito",
      price: 150,
      category: "Special Mojito",
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500"
    },
    {
      id: 3,
      name: "Watermelon Mojito",
      price: 140,
      category: "Fruit Mojito",
      image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=500"
    },
    {
      id: 4,
      name: "Strawberry Mojito",
      price: 160,
      category: "Fruit Mojito",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500"
    },
    {
      id: 5,
      name: "Virgin Mojito",
      price: 110,
      category: "Classic Drinks",
      image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500"
    },
    {
      id: 6,
      name: "Mango Mojito",
      price: 150,
      category: "Fruit Mojito",
      image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=500"
    },
    {
      id: 7,
      name: "Green Apple Mojito",
      price: 140,
      category: "Special Mojito",
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500"
    },
    {
      id: 8,
      name: "Blueberry Mojito",
      price: 170,
      category: "Fruit Mojito",
      image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500"
    },
    {
      id: 9,
      name: "Pineapple Mojito",
      price: 160,
      category: "Tropical Drinks",
      image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500"
    },
    {
      id: 10,
      name: "Orange Mojito",
      price: 130,
      category: "Fruit Mojito",
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500"
    }
  ];

  // Add to Redux Cart
  const handleAddToCart = (item) => {
    dispatch(addToCart(item));

    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="foodie">

      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        theme="colored"
      />

      {/* Header */}
      <header className="drinks-header">
        <h1>🍹 Foodie</h1>
        <p>Fresh Taste, Happy Life!</p>
      </header>

      {/* Drinks Banner */}
      <section className="drinks-banner">
        <div>
          <span className="drinks-banner-tag">
            🍹 FRESH & REFRESHING
          </span>

          <h2>Refreshing Mojito Collection</h2>

          <p>
            Enjoy fresh, cool and delicious mojitos
            made with refreshing fruits and flavours.
          </p>

          <a href="#drinks-menu" className="drinks-explore-btn">
            Explore Menu ↓
          </a>
        </div>
      </section>

      {/* Drinks Section */}
      <section className="drinks-section" id="drinks-menu">

        <div className="drinks-title">
          <span>OUR SPECIAL MENU</span>

          <h2>🍹 Refreshing Drinks</h2>

          <p>
            Choose your favourite drink and enjoy!
          </p>
        </div>

        {/* Drinks Products */}
        <div className="drinks-container">

          {drinksData.map((item) => (

            <div className="drink-card" key={item.id}>

              <div className="drink-img-wrapper">

                <img
                  src={item.image}
                  alt={item.name}
                  className="drink-image"
                  loading="lazy"
                />

                <span className="drink-badge">
                  🍹 FRESH
                </span>

              </div>

              <div className="drink-details">

                <span className="drink-category">
                  {item.category}
                </span>

                <h3>{item.name}</h3>

                <div className="drink-bottom">

                  <h4>₹{item.price}</h4>

                  <button
                    className="drink-add-btn"
                    onClick={() => handleAddToCart(item)}
                  >
                    + Add
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Footer */}
      <footer className="drinks-footer">

        <h3>🍹 Foodie</h3>

        <p>Good Food, Good Mood ❤️</p>

        <p>© 2026 Foodie. All Rights Reserved.</p>

      </footer>

    </div>
  );
}

export default Drinks;
