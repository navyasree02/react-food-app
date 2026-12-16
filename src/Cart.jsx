
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import { QRCode } from "react-qr-code";

import "react-toastify/dist/ReactToastify.css";
import "./Cart.css";

import {
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart
} from "./CartSlice";

function Cart() {

  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  // Calculate total amount
  const totalAmount = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  // Calculate total quantity
  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Delivery and platform fees
  const deliveryFee = totalAmount > 0 ? 40 : 0;
  const platformFee = totalAmount > 0 ? 5 : 0;

  // Grand total
  const grandTotal = totalAmount + deliveryFee + platformFee;

  // Increment quantity
  const handleIncrement = (item) => {
    dispatch(incrementQuantity(item));
  };

  // Decrement quantity
  const handleDecrement = (item) => {

    if (item.quantity === 1) {
      toast.info(`${item.name} removed from cart`);
    }

    dispatch(decrementQuantity(item));
  };

  // Remove food item
  const handleRemove = (item) => {

    dispatch(removeFromCart(item));

    toast.error(`${item.name} removed from cart`);
  };

  // Clear cart
  const handleClearCart = () => {

    dispatch(clearCart());

    toast.success("Cart cleared successfully!");
  };

  // Place order
  const handlePlaceOrder = () => {

    if (cartItems.length === 0) {

      toast.warning("Your cart is empty!");

      return;
    }

    const order = {
      items: cartItems,
      itemTotal: totalAmount,
      deliveryFee,
      platformFee,
      grandTotal,
      orderDate: new Date().toISOString()
    };

    console.log("Order Details:", order);

    toast.success("Your order has been placed successfully!");

    dispatch(clearCart());
  };

  return (

    <div className="cart-page">

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        theme="colored"
      />

      {/* HEADER */}

      <div className="cart-top-header">

        <div>

          <h1>My Cart</h1>

          <p>
            Fresh food, delivered to your doorstep.
          </p>

        </div>

        <div className="cart-count">

          🛒 {totalQuantity} Items

        </div>

      </div>

      {cartItems.length === 0 ? (

        /* EMPTY CART */

        <div className="empty-cart">

          <img
            src="https://cdn-icons-png.flaticon.com/512/11329/11329060.png"
            alt="Empty cart"
          />

          <h2>Your Cart is Empty</h2>

          <p>
            Looks like you haven't added anything delicious yet.
          </p>

        </div>

      ) : (

        <div className="cart-layout">

          {/* LEFT SIDE - FOOD ITEMS */}

          <div className="cart-main">

            <section className="cart-card">

              <div className="card-heading">

                <div>

                  <h2>Order Items</h2>

                  <p>
                    Review your delicious selections
                  </p>

                </div>

                <button
                  className="text-btn"
                  onClick={handleClearCart}
                >

                  Clear All

                </button>

              </div>

              {cartItems.map((item) => (

                <div
                  className="food-item"
                  key={item.id}
                >

                  <div className="food-img">

                    <img
                      src={item.image}
                      alt={item.name}
                      onError={(e) => {

                        e.currentTarget.src =
                          "https://placehold.co/300x250?text=Food";

                      }}
                    />

                  </div>

                  <div className="food-info">

                    <h3>{item.name}</h3>

                    <p className="food-unit-price">

                      ₹{item.price} <span>/ item</span>

                    </p>

                    <div className="food-actions">

                      <div className="quantity-control">

                        <button
                          onClick={() => handleDecrement(item)}
                        >

                          −

                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() => handleIncrement(item)}
                        >

                          +

                        </button>

                      </div>

                      <strong>

                        ₹{Number(item.price) * item.quantity}

                      </strong>

                    </div>

                    <button
                      className="remove-item"
                      onClick={() => handleRemove(item)}
                    >

                      🗑 Remove Item

                    </button>

                  </div>

                </div>

              ))}

            </section>

          </div>

          {/* RIGHT SIDE - BILL SUMMARY */}

          <aside className="cart-sidebar">

            <div className="bill-card">

              <h2>Bill Summary</h2>

              <p className="bill-subtitle">

                Your order price details

              </p>

              <div className="bill-line">

                <span>Items ({totalQuantity})</span>

                <span>₹{totalAmount}</span>

              </div>

              <div className="bill-line">

                <span>Delivery Fee</span>

                <span>₹{deliveryFee}</span>

              </div>

              <div className="bill-line">

                <span>Platform Fee</span>

                <span>₹{platformFee}</span>

              </div>

              <div className="bill-divider"></div>

              {/* TOTAL TO PAY */}

              <div className="bill-total">

                <span>To Pay</span>

                <strong>₹{grandTotal}</strong>

              </div>

              {/* PAYMENT DETAILS */}

              <div className="payment-qr">

                <h2>Payment Details</h2>

                {/* TOTAL AMOUNT */}

                <div className="payment-total">

                  <span>Total Amount:</span>

                  <strong>₹{grandTotal}</strong>

                </div>

                {/* QR CODE */}

                <p className="scan-title">

                  Scan QR Code to Pay

                </p>

                <QRCode
                  value={`upi://pay?pa=8247868935@pytes&pn=NavyaStore&am=${grandTotal.toFixed(2)}&cu=INR`}
                  size={180}
                  level="H"
                />

                <p>
                  Pay using any UPI application
                </p>

                <span className="upi-id">
                  UPI ID: 8247868935@pytes
                  <br/>
                  PN: NavyaStore
                </span>
              </div>

              {/* PLACE ORDER BUTTON */}

              <button
                className="checkout-btn"
                onClick={handlePlaceOrder}
              >

                Place Order <span>→</span>

              </button>

              {/* DELIVERY MESSAGE */}

              <div className="delivery-promise">

                <span>🛵</span>

                <div>

                  <strong>Freshness Delivered</strong>

                  <p>
                    Your food will be prepared fresh.
                  </p>

                </div>

              </div>

              <p className="secure-message">

                ❤️ Thank you for ordering with us!

              </p>

            </div>

          </aside>

        </div>

      )}

    </div>

  );

}

export default Cart;
