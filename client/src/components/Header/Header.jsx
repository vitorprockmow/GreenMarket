import "./Header.css";

function Header() {
  return (
    <header>

      <div className="logo">
        🌳 GreenMarket
      </div>

      <nav>

        <a href="#">Início</a>

        <a href="#">Plantas</a>

        <a href="#">Categorias</a>

        <a href="#">Sobre</a>

        <a href="#">Contato</a>

      </nav>

      <button className="login">
        Login
      </button>

    </header>
  );
}

export default Header;