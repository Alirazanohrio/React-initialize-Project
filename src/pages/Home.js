import { Link } from "react-router-dom";
import image from "../assets/laptop.jpg";

function Home() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <h1>Ali Raza — Advanced Perfumer &amp; Scent Artist.</h1>
        <p>
          Crafting premium fragrances, signature scent systems, and immersive
          aroma experiences for brands, events, and bespoke collections.
        </p>
        <Link className="cta-button" to="/services">
          Explore Expertise
        </Link>
      </div>

      <img
        className="hero-image"
        src={image}
        alt="Artistic workspace for perfume design"
      />
    </section>
  );
}

export default Home;
