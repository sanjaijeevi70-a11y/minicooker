import Footer from "@/components/footer";

const collection = [
  ["🎂", "Classic Cake"],
  ["🍰", "Slice of Joy"],
  ["🧁", "Cupcake Delight"],
  ["🍩", "Donut Dream"],
  ["🍪", "Cookie Crunch"],
  ["🍫", "Choco Lava"],
  ["🍓", "Berry Bliss"],
  ["🍮", "Pudding Perfection"],
  ["🍦", "Ice Cream Cake"],
  ["🥧", "Apple Pie"],
  ["🍡", "Mochi Magic"],
  ["🍧", "Shaved Ice"],
  ["🍬", "Candy Crunch"],
  ["🥞", "Pancake Tower"],
  ["🧇", "Waffle Wonder"],
  ["🥨", "Pretzel Twist"],
  ["🥮", "Mooncake Marvel"],
  ["🥠", "Fortune Cookie"],
  ["🥐", "Croissant Club"],
  ["🥖", "Baguette Bite"],
];

export default function Home() {
  return (
    <>
      <main>
        <section id="home">
          <h1>Sculpted Simplicity.</h1>
          <h2>The ultimate mini cooker, designed to elevate your modern kitchen.</h2>
          <div className="product-container" aria-label="Mini cooker">
            <div className="shape" aria-hidden="true" />
            <div className="product-image" aria-hidden="true">🍲</div>
          </div>
          <a href="/order" className="order-btn">Order Now</a>
        </section>

        <section id="about">
          <h1>About the Cooker.</h1>
          <h2>
            We believe that kitchen appliances should be as beautiful as they are functional.
            Our mini cooker is crafted with premium materials and advanced heating technology
            to deliver perfect results every time.
          </h2>
          <a href="/about" className="order-btn">Our Story</a>
        </section>

        <section id="collection">
          <h1>Our Collection.</h1>
          <h2>Explore our range of elegant designs and finishes tailored to match your unique style.</h2>
          <div className="grid-container">
            {collection.map(([emoji, name]) => (
              <a href="/order" className="card" key={name}>
                <div className="emoji" aria-hidden="true">{emoji}</div>
                <h3>{name}</h3>
                <p>Order Now</p>
              </a>
            ))}
          </div>
          <a href="/collection" className="order-btn">See database collection</a>
        </section>

        <section id="contact">
          <h1>Get in Touch.</h1>
          <form className="contact-form">
            <label>
              <span className="sr-only">Name</span>
              <input type="text" name="name" placeholder="Name" autoComplete="name" required />
            </label>
            <label>
              <span className="sr-only">Email</span>
              <input type="email" name="email" placeholder="Email" autoComplete="email" required />
            </label>
            <label>
              <span className="sr-only">Phone number</span>
              <input type="tel" name="phone" placeholder="Phone Number" autoComplete="tel" required />
            </label>
            <label>
              <span className="sr-only">Message</span>
              <textarea name="message" placeholder="Message" rows={5} required />
            </label>
            <button type="button" className="submit-btn">Send Message</button>
          </form>
        </section>
      </main>
      <Footer />
    </>
  );
}
