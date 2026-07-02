import "./Header.css";

function Header() {
  const hora = new Date().getHours();

  let saudacao = "Boa noite";

  if (hora < 12) {
    saudacao = "Bom dia";
  } else if (hora < 18) {
    saudacao = "Boa tarde";
  }

  return (
    <header className="admin-header">
      <div>
        <h1>
          🌿 GreenMarket Admin
        </h1>

        <p>
          {saudacao}, Vitinho!
          <br />
          Gerencie suas plantas de forma simples e profissional.
        </p>
      </div>

      <div className="header-user">
        <div className="notification">
          🔔
        </div>

        <div className="user-avatar">
          V
        </div>
      </div>
    </header>
  );
}

export default Header;