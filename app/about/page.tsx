import Footer from "@/components/footer";

export const metadata = { title: "About Us - MINI COOKER" };

export default function About() {
  return (
    <>
      <main className="dark-page">
        <section>
          <h1>Our Journey.</h1>
          <h2>
            For over <span className="highlight">five years</span>, we have been crafting
            delicious, <span className="highlight">homemade cakes</span> that bring joy to your table.
          </h2>
          <h2>Our mission with the Mini Cooker is to make premium baking accessible and affordable for everyone.</h2>
          <h2>Experience the perfect blend of tradition and modern convenience.</h2>
        </section>
      </main>
      <Footer />
    </>
  );
}
