import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import QRCode from "react-qr-code";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import "react-toastify/dist/ReactToastify.css";
import "./Cart.css";
import { applyCupon, resetCoupon } from "./cuponSlice";
import { getAddressFromLocation } from "./LocationService";
import {
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart 
} from "./CartSlice";


function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (globalState) => globalState.cart || []
  );

  // Coupon Redux state
  const {
    code,
    discount,
    applied,
    message
  } = useSelector(
    (globalState) => globalState.cuponDetails || {
      code: "",
      discount: 0,
      applied: false,
      message: ""
    }
  );

  const [customerEmail, setCustomerEmail] = useState("");
  const [couponInput, setCouponInput] = useState("");
  const [loading, setLoading] = useState(false);
   const [customerName, setCustomerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  

   const getCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      try {
        const data = await getAddressFromLocation(lat, lng);
        setAddress(data.display_name);
        toast.success("Current location fetched successfully!");
      } catch (error) {
        alert("Unable to fetch address.");
      }
    });
  };
  // Calculate total quantity
  const totalQuantity = cartItems.reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0
  );

  // Calculate food total
  const totalAmount = cartItems.reduce(
    (sum, item) =>
      sum + Number(item.price) * Number(item.quantity || 0),
    0
  );

  // Delivery and platform fees
  const deliveryFee = totalAmount > 0 ? 40 : 0;
  const platformFee = totalAmount > 0 ? 5 : 0;

  // Amount before coupon discount
  const amountAfterDiscount =
    totalAmount + deliveryFee + platformFee;

  // Coupon calculations
const couponDiscountAmount = applied
  ? (amountAfterDiscount * discount) / 100
  : 0;

const finalAmountAfterCoupon = Math.max(
  0,
  amountAfterDiscount - couponDiscountAmount
);

// Tax calculation
const taxAmount = finalAmountAfterCoupon * 0.03;

// Final amount
const netAmount = finalAmountAfterCoupon + taxAmount;
  // Apply coupon
  const handleApplyCoupon = () => {
    if (!couponInput.trim()) {
      toast.warning("Please enter a coupon code!");
      return;
    }

    dispatch(applyCupon(couponInput.trim()));
  };

  // Place order and send email
  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) {
      toast.warning("Your cart is empty!");
      return;
    }

    if (!customerEmail.trim()) {
      toast.warning("Please enter your email address!");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      toast.warning("Please enter a valid email address!");
      return;
    }

    setLoading(true);

    const orderId = `FOOD${Date.now()}`;

    const orderDetails = cartItems.map((item, index) =>
      `${index + 1}. ${item.name} | Quantity: ${item.quantity} | Price: ₹${item.price} | Total: ₹${(
        Number(item.price) * Number(item.quantity)
      ).toFixed(2)}`
    ).join("\n");

    const templateParams = {
      order_id: orderId,
      email: customerEmail,
      customer_email: customerEmail,
      orders: orderDetails,
      order_details: orderDetails,
      item_total: totalAmount.toFixed(2),
      shipping: deliveryFee.toFixed(2),
      platform_fee: platformFee.toFixed(2),
      coupon_code: applied ? code : "No Coupon",
      discount: couponDiscountAmount.toFixed(2),
      tax: taxAmount.toFixed(2),
      grand_total: netAmount.toFixed(2)
    };

    try {
      await emailjs.send(
        "service_1psphdp",
        "template_z6jl9hp",
        templateParams,
        "YeadumydUc6_BqaX6"
      );

      await Swal.fire({
        icon: "success",
        title: "🎉 Order Placed Successfully!",
        html: `
          <p>Confirmation sent to:</p>
          <b>${customerEmail}</b>
          <p>Order ID: ${orderId}</p>
          <h3>Total: ₹${netAmount.toFixed(2)}</h3>
        `,
        confirmButtonText: "Continue",
        confirmButtonColor: "#f97316"
      });

      dispatch(clearCart());
      dispatch(resetCoupon());

      setCustomerEmail("");
      setCouponInput("");

    } catch (error) {
      console.error("Email error:", error);

      Swal.fire({
        icon: "error",
        title: "Order Confirmation Failed",
        text: "Unable to send your confirmation email. Please try again."
      });

    } finally {
      setLoading(false);
    }
  };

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

  // Remove item
  const handleRemove = (item) => {
    dispatch(removeFromCart(item));
    toast.error(`${item.name} removed from cart`);
  };

  // Clear cart
  const handleClearCart = () => {
    dispatch(clearCart());
    dispatch(resetCoupon());
    setCouponInput("");
    toast.success("Cart cleared successfully!");
  };

  return (
    <div className="cart-page">

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
      />

      {/* HEADER */}
      <div className="cart-top-header">
        <div>
          <h1>My Cart</h1>
          <p>Fresh food, delivered to your doorstep.</p>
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

          {/* FOOD ITEMS */}
          <div className="cart-main">

            <section className="cart-card">

              <div className="card-heading">
                <div>
                  <h2>Order Items</h2>
                  <p>Review your delicious selections</p>
                </div>

                <button
                  className="text-btn"
                  onClick={handleClearCart}
                >
                  Clear All
                </button>
              </div>

              {cartItems.map((item) => (

                <div className="food-item" key={item.id}>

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
                        ₹{(
                          Number(item.price) *
                          Number(item.quantity)
                        ).toFixed(2)}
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

          {/* BILL SUMMARY */}
          <aside className="cart-sidebar">

            <div className="bill-card">

              <h2>Bill Summary</h2>

              <p className="bill-subtitle">
                Your order price details
              </p>

              <div className="bill-line">
                <span>Items ({totalQuantity})</span>
                <span>₹{totalAmount.toFixed(2)}</span>
              </div>

              <div className="bill-line">
                <span>Delivery Fee</span>
                <span>₹{deliveryFee.toFixed(2)}</span>
              </div>

              <div className="bill-line">
                <span>Platform Fee</span>
                <span>₹{platformFee.toFixed(2)}</span>
              </div>

    {/* COUPON SECTION */}
<div className="coupon-section">
  <h3>🎟 Apply Coupon</h3>

  <input
    type="text"
    placeholder="Enter coupon code"
    value={couponInput}
    onChange={(e) =>
      setCouponInput(e.target.value.toUpperCase())
    }
  />

  <button
    onClick={handleApplyCoupon}
    disabled={applied}
  >
    {applied ? "Coupon Applied ✓" : "Apply Coupon"}
  </button>

  {message && (
    <p style={{
      color: applied ? "green" : "red",
      fontWeight: "bold"
    }}>
      {message}
    </p>
  )}

  {applied && (
    <div className="coupon-result">

      <p>Coupon Code: <strong>{code}</strong></p>

      <p>Discount: <strong>{discount}%</strong></p>

      <p style={{ color: "green", fontWeight: "bold" }}>
        You Saved: ₹{couponDiscountAmount.toFixed(2)}
      </p>

    </div>
  )}
</div>
<div className="bill-line">
  <span>Coupon Discount</span>
  <span style={{ color: "green" }}>
    -₹{couponDiscountAmount.toFixed(2)}
  </span>
</div>
              <div className="bill-divider"></div>

              <div className="bill-line">
                <span>Amount After Coupon</span>
                <span>
                  ₹{finalAmountAfterCoupon.toFixed(2)}
                </span>
              </div>

              <div className="bill-line">
                <span>Tax (3%)</span>
                <span>₹{taxAmount.toFixed(2)}</span>
              </div>

              <div className="bill-divider"></div>

              {/* FINAL TOTAL */}
              <div className="bill-total">
                <span>To Pay</span>
                <strong>
                  ₹{netAmount.toFixed(2)}
                </strong>
              </div>

              {/* PAYMENT QR */}
              <div className="payment-qr">

                <h2>Payment Details</h2>

                <div className="payment-total">
                  <span>Total Amount:</span>
                  <strong>
                    ₹{netAmount.toFixed(2)}
                  </strong>
                </div>

                <p className="scan-title">
                  Scan QR Code to Pay
                </p>

                <QRCode
                  value={`upi://pay?pa=8247868935@pytes&pn=NavyaStore&am=${netAmount.toFixed(2)}&cu=INR`}
                  size={180}
                  level="H"
                />

                <p>Pay using any UPI application</p>

                <span className="upi-id">
                  UPI ID: 8247868935@pytes
                  <br />
                  PN: NavyaStore
                </span>

              </div>
              <h2>Customer Delivery Details</h2>

      <div>
        <label>Customer Name</label>

        <input
          type="text"
          placeholder="Enter your full name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />
      </div>

      <br />

      <div>
        <label>Mobile Number</label>

        <input
          type="tel"
          placeholder="Enter 10 digit mobile number"
          value={mobile}
          maxLength="10"
          onChange={(e) => setMobile(e.target.value)}
        />
      </div>

      <br />

      <div></div>

      <br />

      <div>
        <label>Delivery Address</label>

        <textarea
          rows="4"
          cols="40"
          placeholder="Enter your complete delivery address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>

      <br />

      <button onClick={getCurrentLocation} disabled={loading}>
        📍 Get Current Location
      </button>

      <hr />

              {/* CUSTOMER EMAIL */}
              <div>
                <label>
                  📧 Enter your Gmail to receive order confirmation
                </label>

                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) =>
                    setCustomerEmail(e.target.value)
                  }
                  placeholder="you@example.com"
                />
              </div>

              {/* PLACE ORDER */}
              <button
                className="checkout-btn"
                onClick={handlePlaceOrder}
                disabled={loading}
              >
                {loading
                  ? "Processing..."
                  : "Place Order →"}
              </button>

              <div className="delivery-promise">
                <span>🛵</span>

                <div>
                  <strong>Freshness Delivered</strong>
                  <p>Your food will be prepared fresh.</p>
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