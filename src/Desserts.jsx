 
import React from "react";
import "./Desserts.css";

import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Desserts() {

  const dispatch = useDispatch();

  const desserts = [
    {
      id: 1,
      name: "Chocolate Cake",
      price: 250,
      category: "Chocolate Desserts",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
      id: 2,
      name: "Ice Cream",
      price: 150,
      category: "Frozen Desserts",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"
    },
    {
      id: 3,
      name: "Chocolate Donut",
      price: 100,
      category: "Bakery",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500"
    },
    {
      id: 4,
      name: "Cheesecake",
      price: 280,
      category: "Creamy Desserts",
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500"
    },
    {
      id: 5,
      name: "Macarons",
      price: 180,
      category: "French Desserts",
      image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500"
    },
    {
      id: 6,
      name: "Brownie",
      price: 120,
      category: "Chocolate Desserts",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500"
    },
    {
      id: 7,
      name: "Cupcake",
      price: 90,
      category: "Bakery",
      image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500"
    },
    {
      id: 8,
      name: "Waffles",
      price: 200,
      category: "Sweet Specials",
      image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500"
    },
    {
      id: 9,
      name: "Tiramisu",
      price: 300,
      category: "Italian Desserts",
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500"
    },
    {
      id: 10,
      name: "Pancakes",
      price: 220,
      category: "Sweet Specials",
      image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500"
    }
  ];

  // Add Dessert to Redux Cart

  const handleAddToCart = (item) => {

    dispatch(addToCart(item));

    toast.success(`${item.name} added to cart!`);

  };

  return (

    <div className="desserts-page">

      {/* Toast Notifications */}

      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        theme="colored"
      />

      {/* Header */}

      <header className="desserts-header">

        <h1>🍽️ Foodie</h1>

        <p>Fresh Taste, Happy Life!</p>

      </header>

      {/* Dessert Banner */}

      <section className="desserts-banner">

        <div>

          <span className="dessert-banner-tag">
            🍰 SWEET & DELICIOUS
          </span>

          <h2>Delicious Desserts</h2>

          <p>
            Enjoy our delicious cakes, ice creams and
            sweet treats prepared with love.
          </p>

          <a href="#dessert-menu" className="dessert-explore-btn">
            Explore Menu ↓
          </a>

        </div>

      </section>

      {/* Dessert Menu */}

      <section className="desserts-section" id="dessert-menu">

        <div className="desserts-title">

          <span>OUR SPECIAL MENU</span>

          <h2>🍰 Delicious Desserts</h2>

          <p>Choose your favourite dessert and enjoy!</p>

        </div>

        {/* Dessert Products */}

        <div className="desserts-grid">

          {desserts.map((item) => (

            <div className="dessert-card" key={item.id}>

              <div className="dessert-img-wrapper">

                <img
                  src={item.image}
                  alt={item.name}
                  className="dessert-image"
                  loading="lazy"
                />

                <span className="dessert-badge">
                  🍰 SWEET
                </span>

              </div>

              <div className="dessert-info">

                <span className="dessert-category">
                  {item.category}
                </span>

                <h3>{item.name}</h3>

                <div className="dessert-bottom">

                  <h4>₹{item.price}</h4>

                  <button
                    className="dessert-add-btn"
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

      <footer className="desserts-footer">

        <h3>🍊 Foodie</h3>

        <p>Good Food, Good Mood ❤️</p>

        <p>© 2026 Foodie. All Rights Reserved.</p>

      </footer>

    </div>

  );

}

export default Desserts;
