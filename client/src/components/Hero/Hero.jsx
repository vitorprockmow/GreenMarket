import "./Hero.css";
import hero from "../../assets/images/hero.png.webp";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-text">

        <h1>
          Encontre a planta perfeita para seu ambiente 🌿
        </h1>

        <p>
          Compre plantas, flores, árvores, vasos e acessórios com qualidade e segurança.
        </p>

        <button>
          Explorar Plantas
        </button>

      </div>

      <div className="hero-image">
        <img src={hero} alt="Planta" />
      </div>

    </section>
  );
}

export default Hero;