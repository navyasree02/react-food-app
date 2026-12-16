
import React from "react";
import "./NonVeg.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const nonVegItems = [
    {
        id: 1,
        name: "Chicken Biryani",
        price: 220,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
    },
    {
        id: 2,
        name: "Butter Chicken",
        price: 250,
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500"
    },
    {
        id: 3,
        name: "Chicken 65",
        price: 180,
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500"
    },
    {
        id: 4,
        name: "Chicken Tikka",
        price: 220,
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500"
    },
    {
        id: 5,
        name: "Chicken Fried Rice",
        price: 170,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500"
    },
    {
        id: 6,
        name: "Chicken Lollipop",
        price: 200,
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=500"
    },
    {
        id: 7,
        name: "Chicken Kebab",
        price: 210,
        image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=500"
    },
    {
        id: 8,
        name: "Mutton Biryani",
        price: 300,
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500"
    },
    {
        id: 9,
        name: "Mutton Curry",
        price: 280,
        image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=500"
    },
    {
        id: 10,
        name: "Mutton Rogan Josh",
        price: 320,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500"
    },
    {
        id: 11,
        name: "Mutton Keema",
        price: 240,
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500"
    },
    {
        id: 12,
        name: "Mutton Kebab",
        price: 260,
        image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=500"
    },
    {
        id: 13,
        name: "Mutton Chops",
        price: 350,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500"
    },
    {
        id: 14,
        name: "Fish Fry",
        price: 200,
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500"
    },
    {
        id: 15,
        name: "Fish Curry",
        price: 230,
        image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500"
    },
    {
        id: 16,
        name: "Fish Biryani",
        price: 250,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
    },
    {
        id: 17,
        name: "Grilled Fish",
        price: 280,
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500"
    },
    {
        id: 18,
        name: "Fish Tikka",
        price: 240,
        image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500"
    },
    {
        id: 19,
        name: "Fish Masala",
        price: 220,
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500"
    },
    {
        id: 20,
        name: "Tandoori Fish",
        price: 290,
        image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500"
    }
];

function NonVeg() {

    const dispatch = useDispatch();

    const handleAddToCart = (item) => {
        dispatch(addToCart(item));

        toast.success(
            `${item.name} added to cart successfully!`,
            {
                position: "bottom-center",
                autoClose: 2000,
                theme: "colored"
            }
        );
    };

    return (
        <>
            <ToastContainer
                position="bottom-center"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                pauseOnHover
                draggable
                theme="colored"
            />

            <div className="nonveg-page">

                <div className="nonveg-header">
                    <div>
                        <span className="nonveg-tag">
                            FRESH & DELICIOUS
                        </span>

                        <h1>Non-Veg Specials 🍗</h1>

                        <p>
                            Enjoy delicious chicken, mutton
                            and fish recipes.
                        </p>
                    </div>

                    <span className="nonveg-count">
                        {nonVegItems.length} Products
                    </span>
                </div>

                <div className="nonveg-banner">
                    <div className="nonveg-banner-content">
                        <h2>Delicious Non-Veg Food</h2>

                        <p>
                            Enjoy tasty chicken, mutton and fish
                            recipes prepared with authentic flavours.
                        </p>

                        <a href="#nonveg-products">
                            Explore Menu →
                        </a>
                    </div>
                </div>

                <section
                    className="nonveg-section"
                    id="nonveg-products"
                >
                    <div className="nonveg-title">
                        <span>OUR SPECIAL MENU</span>

                        <h2>🍗 Non-Veg Collection</h2>

                        <p>
                            Choose your favourite food and enjoy!
                        </p>
                    </div>

                    <div className="nonveg-grid">
                        {nonVegItems.map((item) => (
                            <div
                                className="nonveg-card"
                                key={item.id}
                            >
                                <div className="nonveg-image-box">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        loading="lazy"
                                    />
                                </div>

                                <div className="nonveg-details">
                                    <h3>{item.name}</h3>

                                    <p className="nonveg-quantity">
                                        {item.quantity}
                                    </p>

                                    <div className="nonveg-bottom">
                                        <div className="nonveg-price">
                                            <strong>
                                                ₹{item.price}
                                            </strong>
                                        </div>

                                        <button
                                            className="add-cart-btn"
                                            onClick={() =>
                                                handleAddToCart(item)
                                            }
                                        >
                                            + Add
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <footer className="nonveg-footer">
                    <h2>🍗 Foodie</h2>

                    <p>Fresh Food, Happy Life ❤️</p>

                    <p>
                        © 2026 Foodie. All Rights Reserved.
                    </p>
                </footer>

            </div>
        </>
    );
}

export default NonVeg;
