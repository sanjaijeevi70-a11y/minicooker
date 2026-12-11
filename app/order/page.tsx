import Footer from "@/components/footer";

export const metadata = { title: "Order Now - MINI COOKER" };

export default function Order() {
  return (
    <>
      <main>
        <section>
          <h1>Place Your Order.</h1>
          <h2>Fill in the details below to secure your premium mini cooker.</h2>
          <div className="contact-form">
            <label>
              <span className="sr-only">Full name</span>
              <input type="text" name="name" placeholder="Full Name" autoComplete="name" />
            </label>
            <label>
              <span className="sr-only">Email address</span>
              <input type="email" name="email" placeholder="Email Address" autoComplete="email" />
            </label>
            <label>
              <span className="sr-only">Phone number</span>
              <input type="tel" name="phone" placeholder="Phone Number" autoComplete="tel" />
            </label>
            <label>
              <span className="sr-only">Edition</span>
              <select name="edition" defaultValue="Standard Edition">
                <option>Standard Edition</option>
                <option>Premium Edition</option>
                <option>Deluxe Edition</option>
              </select>
            </label>
            <label>
              <span className="sr-only">Shape</span>
              <select name="shape" defaultValue="Rectangular">
                <option>Rectangular</option>
                <option>Square</option>
                <option>Heart</option>
                <option>Circle</option>
              </select>
            </label>
            <label>
              <span>Select your reference image</span>
              <input type="file" name="reference-image" accept="image/*" />
            </label>
            <label>
              <span className="sr-only">Special ingredients</span>
              <textarea name="ingredients" placeholder="Special Ingredients" rows={4} />
            </label>
            <a href="/order-success" className="submit-btn">Confirm Order</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
