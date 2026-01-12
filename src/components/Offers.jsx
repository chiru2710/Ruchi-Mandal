export default function Offers({ addToCart }) {

  const imagePath = (img) =>
    new URL(`../assets/images/${img}`, import.meta.url).href

  return (
    <section className="offers-container section-spacing">

      <div className="offer-card">
        <div className="image-circle">
          <img src={imagePath("1.jpeg")} />
        </div>
        <div className="content">
          <h3>Tasty Thursdays</h3>
          <p className="discount">20% <span>off</span></p>
          <button
            className="order-btn"
            onClick={() =>
              addToCart({
                title: "Paneer Tikka",
                price: 220,
                image: imagePath("1.jpeg")
              })
            }
          >
            Order Now <i className="bi bi-cart-fill"></i>
          </button>
        </div>
      </div>

      <div className="offer-card">
        <div className="image-circle">
          <img src={imagePath("2.jpg")} />
        </div>
        <div className="content">
          <h3>Biryani Blast</h3>
          <p className="discount">15% <span>off</span></p>
          <button
            className="order-btn"
            onClick={() =>
              addToCart({
                title: "Chicken Biryani",
                price: 250,
                image: imagePath("2.jpg")
              })
            }
          >
            Order Now <i className="bi bi-cart-fill"></i>
          </button>
        </div>
      </div>

    </section>
  )
}
