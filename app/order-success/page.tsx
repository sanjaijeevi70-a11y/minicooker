export const metadata = { title: "Order Confirmed - MINI COOKER" };

export default function OrderSuccess() {
  return (
    <main>
      <section>
        <div className="success-icon" aria-hidden="true">✓</div>
        <h1>Order Confirmed.</h1>
        <h2>Thank you for your order. We will process it shortly.</h2>
        <a href="/" className="home-btn">Return to Home</a>
      </section>
    </main>
  );
}
