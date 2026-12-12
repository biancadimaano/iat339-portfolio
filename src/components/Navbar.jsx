import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav class="site-nav flex row justify-between align-center">
      <Link to="/" class="site-nav-brand">
        bianca.
      </Link>
      <div class="site-nav-links flex row">
        <a href="/#works">selected works</a>
        <a href="/#about">about</a>
        <a href="/#contact">contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
