export default function Header() {
  return (
    <header className="site-header">
      <a className="logo" href="/" aria-label="Mini Cooker home">MINI COOKER</a>
      <nav aria-label="Main navigation">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/#collection">Collection</a>
        <a href="/#contact">Contact</a>
      </nav>
    </header>
  );
}
