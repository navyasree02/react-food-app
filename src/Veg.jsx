import React from "react";
import "./Veg.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Veg() {
  const dispatch = useDispatch();

  const vegItems = [
    {
      id: 1,
      name: "Paneer Butter Masala",
      price: 180,
      rating: 4.7,
      category: "North Indian",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500"
    },
    {
      id: 2,
      name: "Veg Biryani",
      price: 150,
      rating: 3.9,
      category: "Rice Specials",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500"
    },
    {
      id: 3,
      name: "Masala Dosa",
      price: 80,
      rating: 4.0,
      category: "South Indian",
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500"
    },
    {
      id: 4,
      name: "Veg Fried Rice",
      price: 130,
      rating: 4.1,
      category: "Chinese",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500"
    },
    {
      id: 5,
      name: "Chole Bhature",
      price: 120,
      rating: 4.3,
      category: "North Indian",
      image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500"
    },
    {
      id: 6,
      name: "Paneer Tikka",
      price: 160,
      rating: 4.7,
      category: "Starters",
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500"
    },
    {
      id: 7,
      name: "Veg Manchurian",
      price: 140,
      rating: 4.5,
      category: "Chinese",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500"
    },
    {
      id: 8,
      name: "Aloo Paratha",
      price: 70,
      rating: 4.6,
      category: "Breakfast",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500"
    },
    {
      id: 9,
      name: "Palak Paneer",
      price: 170,
      rating: 4.4,
      category: "North Indian",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500"
    },
    {
      id: 10,
      name: "Idli Sambar",
      price: 60,
      rating: 4.5,
      category: "South Indian",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500"
    },
    {
      id: 11,
      name: "Pav Bhaji",
      price: 100,
      rating: 4.6,
      category: "Street Food",
      image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500"
    },
    {
      id: 12,
      name: "Veg Pizza",
      price: 200,
      rating: 4.8,
      category: "Fast Food",
      image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=500"
    },
    {
      id: 13,
      name: "Veg Burger",
      price: 110,
      rating: 4.8,
      category: "Fast Food",
      image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500"
    },
    {
      id: 14,
      name: "Hakka Noodles",
      price: 130,
      rating: 4.5,
      category: "Chinese",
      image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500"
    },
    {
      id: 15,
      name: "Mushroom Masala",
      price: 160,
      rating: 4.4,
      category: "North Indian",
      image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500"
    },
    {
      id: 16,
      name: "Veg Momos",
      price: 90,
      rating: 4.7,
      category: "Street Food",
      image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500"
    },
    {
      id: 17,
      name: "Gobi Manchurian",
      price: 120,
      rating: 5.0,
      category: "Chinese",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500"
    },
    {
      id: 18,
      name: "Malai Kofta",
      price: 190,
      rating: 4.7,
      category: "North Indian",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500"
    },
    {
      id: 19,
      name: "Veg Pulao",
      price: 120,
      rating: 4.9,
      category: "Rice Specials",
      image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500"
    },
    {
      id: 20,
      name: "Spring Rolls",
      price: 100,
      rating: 5.0,
      category: "Starters",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500"
    }
  ];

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
      <header className="veg-header">
        <h1>🍽️ Foodie</h1>
        <p>Fresh Taste, Happy Life!</p>
      </header>
      <section className="veg-banner">
        <div>
          <span className="banner-tag">🌿 100% Vegetarian</span>
          <h2>Delicious Veg Menu</h2>
          <p>
            Enjoy fresh, tasty and healthy vegetarian
            dishes made with love.
          </p>
          <a href="#veg-menu" className="explore-btn">
            Explore Menu ↓
          </a>
        </div>
      </section>
      <section className="veg-section" id="veg-menu">
        <div className="veg-title">
          <span>OUR SPECIAL MENU</span>
          <h2>🌱 Vegetarian Delights</h2>
          <p>Choose your favourite food and enjoy!</p>
        </div>
        <div className="veg-container">
          {vegItems.map((item) => (
            <div className="food-card" key={item.id}>
              <div className="food-img-wrapper">
                <img
                  src={item.image}
                  alt={item.name}
                  className="food-image"
                  loading="lazy"
                />
                <span className="veg-badge">
                  🟢 VEG
                </span>
              </div>
              <div className="food-details">
                <span className="food-category">
                  {item.category}
                </span>
                <h3>{item.name}</h3>
                <div className="food-bottom">
                  <h4>₹{item.price}</h4>
                  <button
                    className="add-cart-btn"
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
      <footer className="veg-footer">
        <h3>🍊 Foodie</h3>
        <p>Good Food, Good Mood ❤️</p>
        <p>© 2026 Foodie. All Rights Reserved.</p>
      </footer>
    </div>  
  );
}
export default Veg;