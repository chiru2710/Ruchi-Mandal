import { useState } from "react"

export default function Cart({ cart, setCart }) {

  const [payment, setPayment] = useState("cod")

  const increase = (title) => {
    setCart(cart.map(i =>
      i.title === title ? { ...i, qty: i.qty + 1 } : i
    ))
  }

  const decrease = (title) => {
    setCart(
      cart
        .map(i => i.title === title ? { ...i, qty: i.qty - 1 } : i)
        .filter(i => i.qty > 0)
    )
  }

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0)

  const placeOrder = () => {
    alert(`Order placed successfully!\nPayment Mode: ${payment === "cod" ? "Cash on Delivery" : "Online Payment"}`)
    setCart([])
  }

  return (
    <div className="form-section">
      <h2>Your Cart</h2>

      {cart.length === 0 && <p>Your cart is empty</p>}

      {cart.map(item => (
        <div
          key={item.title}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            margin: "15px 0"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <img
              src={item.image}
              alt={item.title}
              style={{ width: "60px", height: "60px", borderRadius: "8px", objectFit: "cover" }}
            />
            <strong>{item.title}</strong>
          </div>

          <div>
            <button onClick={() => decrease(item.title)}>-</button>
            <span style={{ margin: "0 10px" }}>{item.qty}</span>
            <button onClick={() => increase(item.title)}>+</button>
          </div>

          <strong>₹{item.price * item.qty}</strong>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <h3>Total: ₹{total}</h3>

          <div style={{ margin: "15px 0", textAlign: "left" }}>
            <label>
              <input
                type="radio"
                checked={payment === "cod"}
                onChange={() => setPayment("cod")}
              /> Cash on Delivery
            </label><br/>

            <label>
              <input
                type="radio"
                checked={payment === "online"}
                onChange={() => setPayment("online")}
              /> Online Payment
            </label>
          </div>

          <button className="submit-btn" onClick={placeOrder}>
            Place Order
          </button>
        </>
      )}
    </div>
  )
}
